import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Employee, { IEmployee } from '../models/Employee';

// Extend Express Request interface to include employee
export interface AuthRequest extends Request {
  employee?: IEmployee;
}

// Interface for JWT payload
interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

// Middleware to protect routes
export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let token: string | undefined;

    // Check if token exists in Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    // Check if token exists
    if (!token) {
      res.status(401).json({
        success: false,
        message: 'Not authorized to access this route. Please login.',
      });
      return;
    }

    try {
      // Verify token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'your-secret-key'
      ) as JwtPayload;

      // Get employee from token
      const employee = await Employee.findById(decoded.id).select('-password');

      if (!employee) {
        res.status(401).json({
          success: false,
          message: 'Employee not found',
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

      // Add employee to request object
      req.employee = employee;
      next();
    } catch (error) {
      res.status(401).json({
        success: false,
        message: 'Invalid token',
      });
      return;
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error in authentication',
    });
    return;
  }
};

// Middleware to authorize specific roles
export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.employee) {
      res.status(401).json({
        success: false,
        message: 'Not authorized',
      });
      return;
    }

    if (!roles.includes(req.employee.role)) {
      res.status(403).json({
        success: false,
        message: `User role '${req.employee.role}' is not authorized to access this route`,
      });
      return;
    }

    next();
  };
};
