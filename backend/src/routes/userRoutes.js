const express = require('express');
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getUserHealthInfo
} = require('../controllers/userController');
const { authenticate, authorize, authorizeOwnerOrAdmin } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Admin only routes
router.get('/', authorize('admin'), getUsers);

// User specific routes (user can access own data, admin can access all)
router.get('/:userId', authorizeOwnerOrAdmin(), getUser);
router.put('/:userId', authorizeOwnerOrAdmin(), updateUser);
router.delete('/:userId', authorize('admin'), deleteUser);
router.get('/:userId/health-info', authorizeOwnerOrAdmin(), getUserHealthInfo);

module.exports = router;