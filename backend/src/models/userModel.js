// src/models/userModel.js
const db = require('../db');

async function createUser({ name, email, passwordHash, role = 'user', avatarUrl = null }) {
  const [res] = await db.execute(
    `INSERT INTO users (name,email,password_hash,role,avatar_url) VALUES (?,?,?,?,?)`,
    [name, email, passwordHash, role, avatarUrl]
  );
  return { id: res.insertId };
}

async function findByEmail(email) {
  const [rows] = await db.execute(`SELECT * FROM users WHERE email = ?`, [email]);
  return rows[0];
}

async function findById(id) {
  const [rows] = await db.execute(`SELECT id,name,email,role,avatar_url,created_at FROM users WHERE id = ?`, [id]);
  return rows[0];
}

async function listUsers() {
  const [rows] = await db.execute(`SELECT id,name,email,role,avatar_url,created_at FROM users`);
  return rows;
}

module.exports = { createUser, findByEmail, findById, listUsers };
