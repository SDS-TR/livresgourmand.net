const db = require('../config/db');

const productSelect = `
  SELECT products.*, categories.name AS category
  FROM products
  LEFT JOIN categories ON products.category_id = categories.id
`;

exports.create = (req, res) => {
  const { name, auteur, isbn, niveau, price, category_id, description, stock } = req.body;
  const image = req.file ? req.file.filename : req.body.image || null;

  db.query(
    `INSERT INTO products (name, auteur, isbn, niveau, price, image, category_id, description, stock)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      name,
      auteur || '',
      isbn || '',
      niveau || 'amateur',
      price,
      image,
      category_id || null,
      description || '',
      stock || 0,
    ],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({ message: 'Ouvrage ajouté' });
    }
  );
};

exports.getAll = (req, res) => {
  const { category_id, search, niveau, sort } = req.query;
  let sql = productSelect + ' WHERE products.stock > 0';
  const params = [];

  if (category_id) {
    sql += ' AND products.category_id = ?';
    params.push(category_id);
  }

  if (niveau) {
    sql += ' AND products.niveau = ?';
    params.push(niveau);
  }

  if (search) {
    sql += ` AND (
      products.name LIKE ? OR products.description LIKE ?
      OR products.auteur LIKE ? OR products.isbn LIKE ?
    )`;
    const term = `%${search}%`;
    params.push(term, term, term, term);
  }

  if (sort === 'popularite') {
    sql += ' ORDER BY products.popularite DESC, products.name ASC';
  } else if (sort === 'prix_asc') {
    sql += ' ORDER BY products.price ASC';
  } else if (sort === 'prix_desc') {
    sql += ' ORDER BY products.price DESC';
  } else {
    sql += ' ORDER BY products.name ASC';
  }

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

exports.getAllAdmin = (req, res) => {
  let sql = productSelect + ' WHERE 1=1 ORDER BY products.name ASC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  db.query(productSelect + ' WHERE products.id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!results.length) {
      return res.status(404).json({ message: 'Ouvrage introuvable' });
    }

    const product = results[0];
    const productId = req.params.id;

    db.query(
      `SELECT a.id, a.note, a.option_label, a.created_at, u.nom AS author_name
       FROM avis a JOIN users u ON a.user_id = u.id
       WHERE a.product_id = ? ORDER BY a.created_at DESC`,
      [productId],
      (avisErr, avis) => {
        db.query(
          `SELECT c.id, c.contenu, c.created_at, u.nom AS author_name
           FROM commentaires c JOIN users u ON c.user_id = u.id
           WHERE c.product_id = ? AND c.valide = 1 ORDER BY c.created_at DESC`,
          [productId],
          (comErr, commentaires) => {
            res.json({
              ...product,
              avis: avisErr ? [] : avis,
              commentaires: comErr ? [] : commentaires,
            });
          }
        );
      }
    );
  });
};

exports.update = (req, res) => {
  const { name, auteur, isbn, niveau, price, category_id, description, stock, image } = req.body;
  const uploaded = req.file ? req.file.filename : image;

  db.query(
    `UPDATE products SET name=?, auteur=?, isbn=?, niveau=?, price=?,
     category_id=?, description=?, stock=?, image=COALESCE(?, image)
     WHERE id=?`,
    [
      name,
      auteur || '',
      isbn || '',
      niveau || 'amateur',
      price,
      category_id || null,
      description || '',
      stock || 0,
      uploaded || null,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: 'Ouvrage modifié' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM products WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: 'Ouvrage supprimé' });
  });
};

exports.salesReport = (req, res) => {
  const { from, to, category_id } = req.query;
  let sql = `
    SELECT c.name AS category, SUM(oi.quantity) AS units_sold,
           SUM(oi.quantity * oi.price) AS revenue
    FROM order_items oi
    JOIN orders o ON oi.order_id = o.id
    JOIN products p ON oi.product_id = p.id
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE o.payment_status = 'paye'
  `;
  const params = [];

  if (from) {
    sql += ' AND o.created_at >= ?';
    params.push(from);
  }
  if (to) {
    sql += ' AND o.created_at <= ?';
    params.push(to);
  }
  if (category_id) {
    sql += ' AND p.category_id = ?';
    params.push(category_id);
  }

  sql += ' GROUP BY c.id, c.name ORDER BY revenue DESC';

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};
