import express from 'express';
import {
  getAllQuotations,
  getQuotationById,
  createQuotation,
  updateQuotation,
  deleteQuotation,
  searchQuotations,
  filterQuotationsByStatus,
  generateQuotationPDF,
} from './quotation.controller';
import { protect, authorize } from '../../middlewares/auth';

const router = express.Router();

// Search and filter routes (must be before :id routes)
router.get('/search', protect, searchQuotations);
router.get('/filter', protect, filterQuotationsByStatus);

// CRUD routes
router.get('/', protect, getAllQuotations);
router.get('/:id', protect, getQuotationById);
router.post('/', protect, createQuotation);
router.put('/:id', protect, updateQuotation);
router.delete('/:id', protect, deleteQuotation);

// PDF generation route
router.get('/:id/pdf', protect, generateQuotationPDF);

export default router;
