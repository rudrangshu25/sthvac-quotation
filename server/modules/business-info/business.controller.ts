import { Response, NextFunction } from 'express';
import BusinessInfo from './business.model';
import { AuthRequest } from '../../middlewares/auth';
import {
  uploadToS3,
  deleteFromS3,
  getBusinessFileKey,
  BUSINESS_FILES,
} from '../../utils/s3';

// @desc    Get business information
// @route   GET /api/business/info
// @access  Public
export const getBusinessInfo = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const businessInfo = await BusinessInfo.findOne();

    if (!businessInfo) {
      res.status(404).json({
        success: false,
        message: 'Business information not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: businessInfo,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching business information',
      error: error.message,
    });
  }
};

// @desc    Create business information
// @route   POST /api/business/info
// @access  Private (Admin only)
export const createBusinessInfo = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Check if business info already exists
    const existingBusinessInfo = await BusinessInfo.findOne();

    if (existingBusinessInfo) {
      res.status(400).json({
        success: false,
        message: 'Business information already exists. Use PUT to update.',
      });
      return;
    }

    const businessInfo = await BusinessInfo.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Business information created successfully',
      data: businessInfo,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while creating business information',
      error: error.message,
    });
  }
};

// @desc    Update business information
// @route   PUT /api/business/info
// @access  Private (Admin only)
export const updateBusinessInfo = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const businessInfo = await BusinessInfo.findOne();

    if (!businessInfo) {
      res.status(404).json({
        success: false,
        message: 'Business information not found. Use POST to create.',
      });
      return;
    }

    // Update business info
    const updatedBusinessInfo = await BusinessInfo.findByIdAndUpdate(
      businessInfo._id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: 'Business information updated successfully',
      data: updatedBusinessInfo,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while updating business information',
      error: error.message,
    });
  }
};

// @desc    Upload business logo
// @route   POST /api/business/logo
// @access  Private (Admin only)
export const uploadLogo = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'Please upload a logo file',
      });
      return;
    }

    const businessInfo = await BusinessInfo.findOne();

    if (!businessInfo) {
      res.status(404).json({
        success: false,
        message: 'Business information not found. Create business info first.',
      });
      return;
    }

    // Get file extension
    const fileExtension = req.file.originalname.split('.').pop() || 'png';

    // Generate S3 key
    const s3Key = getBusinessFileKey(
      (businessInfo._id as any).toString(),
      BUSINESS_FILES.LOGO,
      fileExtension
    );

    // Delete old logo if exists
    if (businessInfo.logo?.key) {
      try {
        await deleteFromS3(businessInfo.logo.key);
      } catch (error) {
        console.error('Error deleting old logo:', error);
      }
    }

    // Upload to S3
    const uploadResult = await uploadToS3(
      s3Key,
      req.file.buffer,
      req.file.mimetype,
      {
        businessId: (businessInfo._id as any).toString(),
        fileType: BUSINESS_FILES.LOGO,
      }
    );

    // Update business info with logo details
    businessInfo.logo = {
      url: uploadResult.url,
      key: uploadResult.key,
    };

    await businessInfo.save();

    res.status(200).json({
      success: true,
      message: 'Logo uploaded successfully',
      data: {
        logo: businessInfo.logo,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while uploading logo',
      error: error.message,
    });
  }
};

// @desc    Upload business signature
// @route   POST /api/business/signature
// @access  Private (Admin only)
export const uploadSignature = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'Please upload a signature file',
      });
      return;
    }

    const businessInfo = await BusinessInfo.findOne();

    if (!businessInfo) {
      res.status(404).json({
        success: false,
        message: 'Business information not found. Create business info first.',
      });
      return;
    }

    // Get file extension
    const fileExtension = req.file.originalname.split('.').pop() || 'png';

    // Generate S3 key
    const s3Key = getBusinessFileKey(
      (businessInfo._id as any).toString(),
      BUSINESS_FILES.SIGNATURE,
      fileExtension
    );

    // Delete old signature if exists
    if (businessInfo.signature?.key) {
      try {
        await deleteFromS3(businessInfo.signature.key);
      } catch (error) {
        console.error('Error deleting old signature:', error);
      }
    }

    // Upload to S3
    const uploadResult = await uploadToS3(
      s3Key,
      req.file.buffer,
      req.file.mimetype,
      {
        businessId: (businessInfo._id as any).toString(),
        fileType: BUSINESS_FILES.SIGNATURE,
      }
    );

    // Update business info with signature details
    businessInfo.signature = {
      url: uploadResult.url,
      key: uploadResult.key,
    };

    await businessInfo.save();

    res.status(200).json({
      success: true,
      message: 'Signature uploaded successfully',
      data: {
        signature: businessInfo.signature,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while uploading signature',
      error: error.message,
    });
  }
};
