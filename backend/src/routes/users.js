// src/routes/users.js
const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const { listUsers, getUser } = require('../controllers/userController');

router.use(authMiddleware);

router.get('/', requireRole('admin'), listUsers);
router.get('/:id', getUser);

module.exports = router;
