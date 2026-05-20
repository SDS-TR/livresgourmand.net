require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('../config/db');

const file = path.join(__dirname, '../database/migration-depuis-votre-base.sql');
const sql = fs.readFileSync(file, 'utf8');

const statements = sql
  .split(';')
  .map((s) => s.trim())
  .filter((s) => s.length > 5);

const run = async () => {
  for (const stmt of statements) {
    await new Promise((resolve) => {
      db.query(stmt, (err) => {
        if (err) {
          console.warn('Ignoré:', err.message.slice(0, 80));
        }
        resolve();
      });
    });
  }
  console.log('Migration terminée.');
  process.exit(0);
};

run();
