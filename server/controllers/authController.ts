import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Employee from '../models/Employee';
import { AuthRequest } from '../middlewares/auth';

// Generate JWT Token
const generateToken = (id: string, email: string, role: string): string => {
  return jwt.sign(
    { id, email, role },
    process.env.JWT_SECRET || 'your-secret-key',
    {
      expiresIn: process.env.JWT_EXPIRE || '30d',
    } as jwt.SignOptions
  );
};

// @desc    Register new employee
// @route   POST /api/auth/register
// @access  Public (or can be protected for admin only)
export const register = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, email, password, role, phoneNumber, employeeId, department } =
      req.body;

    // Check if all required fields are provided
    if (!name || !email || !password || !employeeId) {
      res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
      return;
    }

    // Check if employee already exists
    const existingEmployee = await Employee.findOne({
      $or: [{ email }, { employeeId }],
    });

    if (existingEmployee) {
      res.status(400).json({
        success: false,
        message: 'Employee with this email or employee ID already exists',
      });
      return;
    }

    // Create employee
    const employee = await Employee.create({
      name,
      email,
      password,
      role: role || 'employee',
      phoneNumber,
      employeeId,
      department,
    });

    // Generate token
    const token = generateToken(
      (employee._id as any).toString(),
      employee.email,
      employee.role
    );

    res.status(201).json({
      success: true,
      message: 'Employee registered successfully',
      token,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        employeeId: employee.employeeId,
        department: employee.department,
        phoneNumber: employee.phoneNumber,
        isActive: employee.isActive,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message,
    });
  }
};

// @desc    Login employee
// @route   POST /api/auth/login
// @access  Public
export const login = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Validate email and password
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
      return;
    }

    // Check if employee exists (include password for comparison)
    const employee = await Employee.findOne({ email }).select('+password');

    if (!employee) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
      return;
    }

    // Check if employee is active
    if (!employee.isActive) {
      res.status(401).json({
        success: false,
        message: 'Your account has been deactivated',
      });
      return;
    }

    // Check if password matches
    const isPasswordMatch = await employee.comparePassword(password);

    if (!isPasswordMatch) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
      return;
    }

    // Generate token
    const token = generateToken(
      (employee._id as any).toString(),
      employee.email,
      employee.role
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        employeeId: employee.employeeId,
        department: employee.department,
        phoneNumber: employee.phoneNumber,
        isActive: employee.isActive,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message,
    });
  }
};

// @desc    Get current logged in employee
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const employee = req.employee;

    if (!employee) {
      res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        employeeId: employee.employeeId,
        department: employee.department,
        phoneNumber: employee.phoneNumber,
        isActive: employee.isActive,
        createdAt: employee.createdAt,
        updatedAt: employee.updatedAt,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Update employee password
// @route   PUT /api/auth/updatepassword
// @access  Private
export const updatePassword = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      res.status(400).json({
        success: false,
        message: 'Please provide current password and new password',
      });
      return;
    }

    // Get employee with password
    const employee = await Employee.findById(req.employee?._id).select(
      '+password'
    );

    if (!employee) {
      res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
      return;
    }

    // Check current password
    const isPasswordMatch = await employee.comparePassword(currentPassword);

    if (!isPasswordMatch) {
      res.status(401).json({
        success: false,
        message: 'Current password is incorrect',
      });
      return;
    }

    // Update password
    employee.password = newPassword;
    await employee.save();

    // Generate new token
    const token = generateToken(
      (employee._id as any).toString(),
      employee.email,
      employee.role
    );

    res.status(200).json({
      success: true,
      message: 'Password updated successfully',
      token,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error during password update',
      error: error.message,
    });
  }
};

// @desc    Logout employee
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};
