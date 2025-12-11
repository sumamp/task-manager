// src/routes/tasks.js
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

const {
  createTask,
  listTasks,
  getTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

router.use(authMiddleware);

router.get('/', listTasks);
router.post('/', createTask);
router.get('/:id', getTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

// If you want upload endpoint for attachments that returns a Cloudinary url,
// you can create /tasks/:id/attachment or a generic /uploads route in a separate file.

module.exports = router;
