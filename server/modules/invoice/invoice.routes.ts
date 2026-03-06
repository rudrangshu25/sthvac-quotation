import express from 'express';
import {
  getAllInvoices,
  getInvoiceById,
  createInvoice,
  updateInvoice,
  deleteInvoice,
  searchInvoices,
  filterInvoicesByStatus,
  generateInvoicePDF,
} from './invoice.controller';
import { protect, authorize } from '../../middlewares/auth';

const router = express.Router();

// Search and filter routes (must be before :id routes)
router.get('/search', protect, searchInvoices);
router.get('/filter', protect, filterInvoicesByStatus);

// CRUD routes
router.get('/', protect, getAllInvoices);
router.get('/:id', protect, getInvoiceById);
router.post('/', protect, createInvoice);
router.put('/:id', protect, updateInvoice);
router.delete('/:id', protect, authorize('admin'), deleteInvoice);

// PDF generation route
router.get('/:id/pdf', protect, generateInvoicePDF);

export default router;
