-- Migration depuis le schéma simplifié existant

ALTER TABLE categories ADD COLUMN IF NOT EXISTS description TEXT;

ALTER TABLE users
  MODIFY COLUMN role ENUM('client', 'editeur', 'gestionnaire', 'administrateur') DEFAULT 'client';

UPDATE users SET role = 'administrateur' WHERE role = 'admin';
UPDATE users SET role = 'client' WHERE role = 'user';

ALTER TABLE users ADD COLUMN IF NOT EXISTS nom VARCHAR(120);
ALTER TABLE users ADD COLUMN IF NOT EXISTS actif TINYINT(1) DEFAULT 1;
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE products ADD COLUMN IF NOT EXISTS auteur VARCHAR(255);
ALTER TABLE products ADD COLUMN IF NOT EXISTS isbn VARCHAR(20);
ALTER TABLE products ADD COLUMN IF NOT EXISTS niveau ENUM('debutant', 'amateur', 'chef') DEFAULT 'amateur';
ALTER TABLE products ADD COLUMN IF NOT EXISTS popularite INT DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE products MODIFY COLUMN image VARCHAR(500);

ALTER TABLE orders ADD COLUMN IF NOT EXISTS user_id INT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS adresse_livraison TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS type_livraison VARCHAR(50) DEFAULT 'standard';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_status VARCHAR(50) DEFAULT 'en_attente';

CREATE TABLE IF NOT EXISTS avis (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  note TINYINT NOT NULL,
  option_label VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_avis_user_product (user_id, product_id)
);

CREATE TABLE IF NOT EXISTS commentaires (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  contenu TEXT NOT NULL,
  valide TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS gift_lists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  titre VARCHAR(255) NOT NULL,
  code_partage VARCHAR(12) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS gift_list_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  gift_list_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  FOREIGN KEY (gift_list_id) REFERENCES gift_lists(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  stripe_session_id VARCHAR(255),
  montant DECIMAL(10, 2) NOT NULL,
  statut ENUM('en_attente', 'reussi', 'echoue', 'simule') DEFAULT 'en_attente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  sujet VARCHAR(200),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
