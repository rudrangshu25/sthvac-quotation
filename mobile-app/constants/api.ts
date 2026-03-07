import { Platform } from 'react-native';
import Constants from 'expo-constants';
const apiUrl = process.env.EXPO_PUBLIC_IP_ADDRESS || 'http://localhost:5000';

// API Configuration
// Automatically detects the platform and uses appropriate URL
// For production, set EXPO_PUBLIC_API_URL in your environment

const getBaseUrl = (): string => {
  // Check for environment variable first (for production/staging)
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  // Development URLs based on platform
  if (Platform.OS === 'android') {
    // Android emulator uses 10.0.2.2 to access host machine's localhost
    return `${apiUrl}:5000`;
  }

  // For iOS simulator and web, localhost works fine
  if (Platform.OS === 'ios' || Platform.OS === 'web') {
    return `${apiUrl}:5000`;
  }

  // Fallback - you may need to replace this with your computer's IP
  // Find your IP: Windows (ipconfig), Mac/Linux (ifconfig or ip addr)
  // Example: return 'http://192.168.1.100:5000';
  console.warn('Unknown platform, using localhost. For physical devices, update getBaseUrl() with your computer IP.');
  return 'http://localhost:5000';
};


export const API_CONFIG = {
  BASE_URL: getBaseUrl(),

  ENDPOINTS: {
    // Auth
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    GET_ME: '/api/auth/me',
    UPDATE_PASSWORD: '/api/auth/updatepassword',
    LOGOUT: '/api/auth/logout',

    // Customers
    CUSTOMERS: '/api/customers',
    CUSTOMERS_SEARCH: '/api/customers/search',

    // Products
    PRODUCTS: '/api/products',
    PRODUCTS_SEARCH: '/api/products/search',

    // Quotations
    QUOTATIONS: '/api/quotations',
    QUOTATIONS_SEARCH: '/api/quotations/search',
    QUOTATIONS_FILTER: '/api/quotations/filter',

    // Invoices
    INVOICES: '/api/invoices',
    INVOICES_SEARCH: '/api/invoices/search',
    INVOICES_FILTER: '/api/invoices/filter',

    // Business Info
    BUSINESS_INFO: '/api/business/info',
    BUSINESS_LOGO: '/api/business/logo',
    BUSINESS_SIGNATURE: '/api/business/signature',
  },

  TIMEOUT: 15000, // 15 seconds
};

// Helper function to get full endpoint URL
export const getEndpointUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Log the base URL for debugging
console.log(`API Base URL: ${API_CONFIG.BASE_URL}`);
