import { Response, NextFunction } from 'express';
import Customer from './customer.model';
import { AuthRequest } from '../../middlewares/auth';

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
export const getAllCustomers = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const customers = await Customer.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Customer.countDocuments();

    res.status(200).json({
      success: true,
      count: customers.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: customers,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching customers',
      error: error.message,
    });
  }
};

// @desc    Get customer by ID
// @route   GET /api/customers/:id
// @access  Private
export const getCustomerById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error: any) {
    if (error.kind === 'ObjectId') {
      res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: 'Server error while fetching customer',
      error: error.message,
    });
  }
};

// @desc    Create new customer
// @route   POST /api/customers
// @access  Private
export const createCustomer = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Check if customer with email already exists
    const existingCustomer = await Customer.findOne({ email: req.body.email });

    if (existingCustomer) {
      res.status(400).json({
        success: false,
        message: 'Customer with this email already exists',
      });
      return;
    }

    const customer = await Customer.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: customer,
    });
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating customer',
      error: error.message,
    });
  }
};

// @desc    Update customer
// @route   PUT /api/customers/:id
// @access  Private
export const updateCustomer = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
      return;
    }

    // Check if email is being changed and if it already exists
    if (req.body.email && req.body.email !== customer.email) {
      const existingCustomer = await Customer.findOne({ email: req.body.email });
      if (existingCustomer) {
        res.status(400).json({
          success: false,
          message: 'Customer with this email already exists',
        });
        return;
      }
    }

    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: 'Customer updated successfully',
      data: updatedCustomer,
    });
  } catch (error: any) {
    if (error.kind === 'ObjectId') {
      res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
      return;
    }

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: 'Server error while updating customer',
      error: error.message,
    });
  }
};

// @desc    Delete customer
// @route   DELETE /api/customers/:id
// @access  Private (Admin only)
export const deleteCustomer = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);

    if (!customer) {
      res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Customer deleted successfully',
      data: {},
    });
  } catch (error: any) {
    if (error.kind === 'ObjectId') {
      res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: 'Server error while deleting customer',
      error: error.message,
    });
  }
};

// @desc    Search customers
// @route   GET /api/customers/search?q=
// @access  Private
export const searchCustomers = async (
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

    // Search using text index and additional fields
    const customers = await Customer.find({
      $or: [
        { $text: { $search: searchQuery } },
        { mobile: { $regex: searchQuery, $options: 'i' } },
        { state: { $regex: searchQuery, $options: 'i' } },
        { gstin: { $regex: searchQuery, $options: 'i' } },
      ],
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Customer.countDocuments({
      $or: [
        { $text: { $search: searchQuery } },
        { mobile: { $regex: searchQuery, $options: 'i' } },
        { state: { $regex: searchQuery, $options: 'i' } },
        { gstin: { $regex: searchQuery, $options: 'i' } },
      ],
    });

    res.status(200).json({
      success: true,
      count: customers.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      query: searchQuery,
      data: customers,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error while searching customers',
      error: error.message,
    });
  }
};
