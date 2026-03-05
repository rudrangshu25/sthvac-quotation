import express from 'express';
import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  searchCustomers,
} from './customer.controller';
import { protect, authorize } from '../../middlewares/auth';

const router = express.Router();

// All routes are protected - requires authentication
// Search route must come before :id route to avoid conflict
router.get('/search', protect, searchCustomers);

router.get('/', protect, getAllCustomers);
router.get('/:id', protect, getCustomerById);
router.post('/', protect, createCustomer);
router.put('/:id', protect, updateCustomer);
router.delete('/:id', protect, authorize('admin'), deleteCustomer); // Admin only

export default router;
