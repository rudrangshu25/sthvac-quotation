import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
} from './product.controller';
import { protect, authorize } from '../../middlewares/auth';

const router = express.Router();

// All routes are protected - requires authentication
// Search route must come before :id route to avoid conflict
router.get('/search', protect, searchProducts);

router.get('/', protect, getAllProducts);
router.get('/:id', protect, getProductById);
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, authorize('admin'), deleteProduct); // Admin only

export default router;
