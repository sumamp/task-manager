// src/controllers/userController.js
const userModel = require('../models/userModel');

async function listUsers(req, res) {
  const users = await userModel.listUsers();
  res.json(users);
}

async function getUser(req, res) {
  const id = req.params.id;
  if (Number(id) !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  const u = await userModel.findById(id);
  if (!u) return res.status(404).json({ message: 'Not found' });
  res.json(u);
}

module.exports = { listUsers, getUser };
