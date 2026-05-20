require('dotenv').config();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const db = require('../config/db');

const hash = bcrypt.hashSync('demo1234', 10);

const runSqlFile = (filePath) =>
  new Promise((resolve, reject) => {
    const sql = fs.readFileSync(filePath, 'utf8');
    const statements = sql
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith('--'));

    const next = (i) => {
      if (i >= statements.length) return resolve();
      db.query(statements[i], (err) => {
        if (err && !/Duplicate|already exists|Unknown column/i.test(err.message)) {
          return reject(err);
        }
        next(i + 1);
      });
    };
    next(0);
  });

db.query(
  `UPDATE users SET password = ? WHERE email LIKE '%@livresgourmands.net'`,
  [hash],
  async (err) => {
    if (err) console.warn('Mise à jour mots de passe:', err.message);

    try {
      const seedPath = path.join(__dirname, '../database/seed.sql');
      let sql = fs.readFileSync(seedPath, 'utf8');
      sql = sql.replace(/\$2b\$10\$rQZ8K8Y5Y5Y5Y5Y5Y5Y5YuGKxPLACEHOLDER/g, hash);

      const statements = sql
        .split(';')
        .map((s) => s.trim())
        .filter((s) => s.length > 3);

      for (const stmt of statements) {
        await new Promise((resolve, reject) => {
          db.query(stmt, (e) => (e ? reject(e) : resolve()));
        });
      }

      console.log('Seed terminé. Comptes démo : *@livresgourmands.net / demo1234');
      process.exit(0);
    } catch (e) {
      console.error('Seed échoué:', e.message);
      process.exit(1);
    }
  }
);
