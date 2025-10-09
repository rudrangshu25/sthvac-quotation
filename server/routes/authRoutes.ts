import express from 'express';
import {
  register,
  login,
  getMe,
  updatePassword,
  logout,
} from '../controllers/authController';
import { protect, authorize } from '../middlewares/auth';

const router = express.Router();

// Public routes
router.post('/register', register); // Can be protected with authorize(['admin']) if only admins should register employees
router.post('/login', login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/updatepassword', protect, updatePassword);
router.post('/logout', protect, logout);

// Example: Admin only route for registering new employees
// router.post('/register', protect, authorize('admin'), register);

export default router;
