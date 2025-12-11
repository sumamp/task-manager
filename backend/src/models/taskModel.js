// src/models/taskModel.js
const db = require('../db');

async function createTask({ userId, title, description, status = 'Pending', dueDate = null, attachmentUrl = null }) {
  const [res] = await db.execute(
    `INSERT INTO tasks (user_id,title,description,status,due_date,attachment_url) VALUES (?,?,?,?,?,?)`,
    [userId, title, description, status, dueDate, attachmentUrl]
  );
  return { id: res.insertId };
}

async function getTaskById(id) {
  const [rows] = await db.execute(`SELECT * FROM tasks WHERE id = ?`, [id]);
  return rows[0];
}

async function getTasksForUser(userId) {
  const [rows] = await db.execute(`SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC`, [userId]);
  return rows;
}

async function getAllTasks() {
  const [rows] = await db.execute(`SELECT * FROM tasks ORDER BY created_at DESC`);
  return rows;
}

async function updateTask(id, fields) {
  const sets = [];
  const params = [];
  for (const k in fields) {
    sets.push(`${k} = ?`);
    params.push(fields[k]);
  }
  params.push(id);
  const sql = `UPDATE tasks SET ${sets.join(', ')} WHERE id = ?`;
  const [res] = await db.execute(sql, params);
  return res;
}

async function deleteTask(id) {
  const [res] = await db.execute(`DELETE FROM tasks WHERE id = ?`, [id]);
  return res;
}

module.exports = { createTask, getTaskById, getTasksForUser, getAllTasks, updateTask, deleteTask };
