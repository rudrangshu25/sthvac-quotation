import { Response, NextFunction } from 'express';
import Invoice from './invoice.model';
import { AuthRequest } from '../../middlewares/auth';

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private
export const getAllInvoices = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const invoices = await Invoice.find()
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Invoice.countDocuments();

    res.status(200).json({
      success: true,
      count: invoices.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: invoices,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching invoices',
      error: error.message,
    });
  }
};

// @desc    Get invoice by ID
// @route   GET /api/invoices/:id
// @access  Private
export const getInvoiceById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate('customer')
      .populate('products.product');

    if (!invoice) {
      res.status(404).json({
        success: false,
        message: 'Invoice not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: invoice,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching invoice',
      error: error.message,
    });
  }
};

// @desc    Create new invoice
// @route   POST /api/invoices
// @access  Private
export const createInvoice = async (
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
      dueDate,
      status,
      paidInfo,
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

    const invoice = await Invoice.create({
      customer,
      products,
      otherCharge: otherCharge || 0,
      termsAndCondition,
      date: date || new Date(),
      dueDate,
      status: status || 'unpaid',
      total,
      paidInfo,
    });

    const populatedInvoice = await Invoice.findById(invoice._id)
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price');

    res.status(201).json({
      success: true,
      message: 'Invoice created successfully',
      data: populatedInvoice,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while creating invoice',
      error: error.message,
    });
  }
};

// @desc    Update invoice
// @route   PUT /api/invoices/:id
// @access  Private
export const updateInvoice = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      res.status(404).json({
        success: false,
        message: 'Invoice not found',
      });
      return;
    }

    const {
      customer,
      products,
      otherCharge,
      termsAndCondition,
      date,
      dueDate,
      status,
      paidInfo,
    } = req.body;

    // Recalculate total if products are updated
    if (products) {
      const productsTotal = products.reduce(
        (sum: number, item: any) => sum + (item.totalPrice || item.quantity * item.unitPrice),
        0
      );
      const total = productsTotal + (otherCharge !== undefined ? otherCharge : invoice.otherCharge || 0);

      invoice.products = products;
      invoice.total = total;
    }

    if (customer !== undefined) invoice.customer = customer;
    if (otherCharge !== undefined) {
      invoice.otherCharge = otherCharge;
      // Recalculate total with new otherCharge
      const productsTotal = invoice.products.reduce(
        (sum: number, item: any) => sum + (item.totalPrice || 0),
        0
      );
      invoice.total = productsTotal + otherCharge;
    }
    if (termsAndCondition !== undefined) invoice.termsAndCondition = termsAndCondition;
    if (date !== undefined) invoice.date = date;
    if (dueDate !== undefined) invoice.dueDate = dueDate;
    if (status !== undefined) invoice.status = status;
    if (paidInfo !== undefined) invoice.paidInfo = paidInfo;

    await invoice.save();

    const updatedInvoice = await Invoice.findById(invoice._id)
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price');

    res.status(200).json({
      success: true,
      message: 'Invoice updated successfully',
      data: updatedInvoice,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while updating invoice',
      error: error.message,
    });
  }
};

// @desc    Delete invoice
// @route   DELETE /api/invoices/:id
// @access  Private (Admin only)
export const deleteInvoice = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);

    if (!invoice) {
      res.status(404).json({
        success: false,
        message: 'Invoice not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Invoice deleted successfully',
      data: {},
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while deleting invoice',
      error: error.message,
    });
  }
};

// @desc    Search invoices
// @route   GET /api/invoices/search?q=
// @access  Private
export const searchInvoices = async (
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

    const invoices = await Invoice.find({
      invoiceNumber: { $regex: searchQuery, $options: 'i' },
    })
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Invoice.countDocuments({
      invoiceNumber: { $regex: searchQuery, $options: 'i' },
    });

    res.status(200).json({
      success: true,
      count: invoices.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: invoices,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while searching invoices',
      error: error.message,
    });
  }
};

// @desc    Filter invoices by status
// @route   GET /api/invoices/filter?status=
// @access  Private
export const filterInvoicesByStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const status = req.query.status as string;

    if (!status) {
      res.status(400).json({
        success: false,
        message: 'Please provide a status to filter',
      });
      return;
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const invoices = await Invoice.find({ status })
      .populate('customer', 'name email companyName')
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Invoice.countDocuments({ status });

    res.status(200).json({
      success: true,
      count: invoices.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: invoices,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while filtering invoices',
      error: error.message,
    });
  }
};

// @desc    Generate/download invoice PDF
// @route   GET /api/invoices/:id/pdf
// @access  Private
export const generateInvoicePDF = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate('customer')
      .populate('products.product');

    if (!invoice) {
      res.status(404).json({
        success: false,
        message: 'Invoice not found',
      });
      return;
    }

    // TODO: Implement PDF generation using a library like pdfkit or puppeteer
    // For now, returning invoice data that can be used to generate PDF on client side
    res.status(200).json({
      success: true,
      message: 'PDF generation endpoint - implement with PDF library',
      data: invoice,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while generating PDF',
      error: error.message,
    });
  }
};
