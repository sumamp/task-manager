// src/controllers/taskController.js
const taskModel = require('../models/taskModel');

async function createTask(req, res) {
  const { title, description, status, due_date } = req.body;
  if (!title) return res.status(400).json({ message: 'Title required' });

  const created = await taskModel.createTask({
    userId: req.user.id,
    title,
    description: description || null,
    status: status || 'Pending',
    dueDate: due_date || null,
    attachmentUrl: req.body.attachment_url || null
  });

  res.json({ id: created.id });
}

async function listTasks(req, res) {
  if (req.user.role === 'admin') {
    const all = await taskModel.getAllTasks();
    return res.json(all);
  }
  const tasks = await taskModel.getTasksForUser(req.user.id);
  res.json(tasks);
}

async function getTask(req, res) {
  const id = req.params.id;
  const task = await taskModel.getTaskById(id);
  if (!task) return res.status(404).json({ message: 'Not found' });
  if (task.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  res.json(task);
}

async function updateTask(req, res) {
  const id = req.params.id;
  const task = await taskModel.getTaskById(id);
  if (!task) return res.status(404).json({ message: 'Not found' });
  if (task.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  const allowed = {};
  const { title, description, status, due_date, attachment_url } = req.body;
  if (title !== undefined) allowed.title = title;
  if (description !== undefined) allowed.description = description;
  if (status !== undefined) allowed.status = status;
  if (due_date !== undefined) allowed.due_date = due_date;
  if (attachment_url !== undefined) allowed.attachment_url = attachment_url;

  await taskModel.updateTask(id, allowed);
  res.json({ message: 'updated' });
}

async function deleteTask(req, res) {
  const id = req.params.id;
  const task = await taskModel.getTaskById(id);
  if (!task) return res.status(404).json({ message: 'Not found' });
  if (task.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  await taskModel.deleteTask(id);
  res.json({ message: 'deleted' });
}

module.exports = { createTask, listTasks, getTask, updateTask, deleteTask };
