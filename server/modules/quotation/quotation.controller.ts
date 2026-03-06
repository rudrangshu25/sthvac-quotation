import { Response, NextFunction } from 'express';
import Quotation from './quotation.model';
import { AuthRequest } from '../../middlewares/auth';

// @desc    Get all quotations
// @route   GET /api/quotations
// @access  Private
export const getAllQuotations = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const quotations = await Quotation.find()
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Quotation.countDocuments();

    res.status(200).json({
      success: true,
      count: quotations.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: quotations,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching quotations',
      error: error.message,
    });
  }
};

// @desc    Get quotation by ID
// @route   GET /api/quotations/:id
// @access  Private
export const getQuotationById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const quotation = await Quotation.findById(req.params.id)
      .populate('customer')
      .populate('products.product');

    if (!quotation) {
      res.status(404).json({
        success: false,
        message: 'Quotation not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: quotation,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching quotation',
      error: error.message,
    });
  }
};

// @desc    Create new quotation
// @route   POST /api/quotations
// @access  Private
export const createQuotation = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      customer,
      products,
      otherCharge,
      termsAndCondition,
      date,
    } = req.body;

    // Validate required fields
    if (!customer || !products || products.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Please provide customer and at least one product',
      });
      return;
    }

    // Calculate total from products
    const productsTotal = products.reduce(
      (sum: number, item: any) => sum + (item.totalPrice || item.quantity * item.unitPrice),
      0
    );

    // Calculate final total
    const total = productsTotal + (otherCharge || 0);

    const quotation = await Quotation.create({
      customer,
      products,
      otherCharge: otherCharge || 0,
      termsAndCondition,
      date: date || new Date(),
      total,
    });

    const populatedQuotation = await Quotation.findById(quotation._id)
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price');

    res.status(201).json({
      success: true,
      message: 'Quotation created successfully',
      data: populatedQuotation,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while creating quotation',
      error: error.message,
    });
  }
};

// @desc    Update quotation
// @route   PUT /api/quotations/:id
// @access  Private
export const updateQuotation = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      res.status(404).json({
        success: false,
        message: 'Quotation not found',
      });
      return;
    }

    const {
      customer,
      products,
      otherCharge,
      termsAndCondition,
      date,
    } = req.body;

    // Recalculate total if products are updated
    if (products) {
      const productsTotal = products.reduce(
        (sum: number, item: any) => sum + (item.totalPrice || item.quantity * item.unitPrice),
        0
      );
      const total = productsTotal + (otherCharge !== undefined ? otherCharge : quotation.otherCharge || 0);

      quotation.products = products;
      quotation.total = total;
    }

    if (customer !== undefined) quotation.customer = customer;
    if (otherCharge !== undefined) {
      quotation.otherCharge = otherCharge;
      // Recalculate total with new otherCharge
      const productsTotal = quotation.products.reduce(
        (sum: number, item: any) => sum + (item.totalPrice || 0),
        0
      );
      quotation.total = productsTotal + otherCharge;
    }
    if (termsAndCondition !== undefined) quotation.termsAndCondition = termsAndCondition;
    if (date !== undefined) quotation.date = date;

    await quotation.save();

    const updatedQuotation = await Quotation.findById(quotation._id)
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price');

    res.status(200).json({
      success: true,
      message: 'Quotation updated successfully',
      data: updatedQuotation,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while updating quotation',
      error: error.message,
    });
  }
};

// @desc    Delete quotation
// @route   DELETE /api/quotations/:id
// @access  Private (Admin only)
export const deleteQuotation = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const quotation = await Quotation.findByIdAndDelete(req.params.id);

    if (!quotation) {
      res.status(404).json({
        success: false,
        message: 'Quotation not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Quotation deleted successfully',
      data: {},
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while deleting quotation',
      error: error.message,
    });
  }
};

// @desc    Search quotations
// @route   GET /api/quotations/search?q=
// @access  Private
export const searchQuotations = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const searchQuery = req.query.q as string;

    if (!searchQuery) {
      res.status(400).json({
        success: false,
        message: 'Please provide a search query',
      });
      return;
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const quotations = await Quotation.find({
      quotationNumber: { $regex: searchQuery, $options: 'i' },
    })
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Quotation.countDocuments({
      quotationNumber: { $regex: searchQuery, $options: 'i' },
    });

    res.status(200).json({
      success: true,
      count: quotations.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: quotations,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while searching quotations',
      error: error.message,
    });
  }
};

// @desc    Filter quotations by date range
// @route   GET /api/quotations/filter?startDate=&endDate=
// @access  Private
export const filterQuotationsByStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const startDate = req.query.startDate as string;
    const endDate = req.query.endDate as string;

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    let filter: any = {};

    // Build date filter if provided
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) {
        filter.date.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.date.$lte = new Date(endDate);
      }
    }

    const quotations = await Quotation.find(filter)
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Quotation.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: quotations.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: quotations,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while filtering quotations',
      error: error.message,
    });
  }
};

// @desc    Generate/download quotation PDF
// @route   GET /api/quotations/:id/pdf
// @access  Private
export const generateQuotationPDF = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const quotation = await Quotation.findById(req.params.id)
      .populate('customer')
      .populate('products.product');

    if (!quotation) {
      res.status(404).json({
        success: false,
        message: 'Quotation not found',
      });
      return;
    }

    // TODO: Implement PDF generation using a library like pdfkit or puppeteer
    // For now, returning quotation data that can be used to generate PDF on client side
    res.status(200).json({
      success: true,
      message: 'PDF generation endpoint - implement with PDF library',
      data: quotation,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while generating PDF',
      error: error.message,
    });
  }
};
