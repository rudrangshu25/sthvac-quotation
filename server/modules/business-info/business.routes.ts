import express from 'express';
import multer from 'multer';
import {
  getBusinessInfo,
  createBusinessInfo,
  updateBusinessInfo,
  uploadLogo,
  uploadSignature,
} from './business.controller';
import { protect, authorize } from '../../middlewares/auth';

const router = express.Router();

// Configure multer for file uploads (store in memory)
const storage = multer.memoryStorage();

const fileFilter = (req: any, file: any, cb: any) => {
  // Accept images only
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max file size
  },
});

// Public route
router.get('/info', getBusinessInfo);

// Protected routes (Admin only)
router.post('/info', protect, authorize('admin'), createBusinessInfo);
router.put('/info', protect, authorize('admin'), updateBusinessInfo);
router.post(
  '/logo',
  protect,
  authorize('admin'),
  upload.single('logo'),
  uploadLogo
);
router.post(
  '/signature',
  protect,
  authorize('admin'),
  upload.single('signature'),
  uploadSignature
);

export default router;
