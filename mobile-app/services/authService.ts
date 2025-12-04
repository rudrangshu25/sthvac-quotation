import axios, { AxiosError } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_CONFIG, getEndpointUrl } from '@/constants/api';

// Constants
const TOKEN_KEY = 'authToken';
const USER_KEY = 'userData';

// Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phoneNumber?: string;
  employeeId: string;
  department?: string;
  role?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  employee: {
    id: string;
    name: string;
    email: string;
    role: string;
    employeeId: string;
    department?: string;
    phoneNumber?: string;
    isActive: boolean;
  };
}

export interface ErrorResponse {
  success: boolean;
  message: string;
  error?: string;
}

// Configure axios
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add token to requests
api.interceptors.request.use(
  async (config) => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ErrorResponse>) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage
      await clearAuth();
    }
    return Promise.reject(error);
  }
);

// Token Management
export const saveToken = async (token: string): Promise<void> => {
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } catch (error) {
    console.error('Error saving token:', error);
    throw new Error('Failed to save authentication token');
  }
};

export const getToken = async (): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

export const removeToken = async (): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error('Error removing token:', error);
  }
};

// User Data Management
export const saveUserData = async (userData: any): Promise<void> => {
  try {
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(userData));
  } catch (error) {
    console.error('Error saving user data:', error);
    throw new Error('Failed to save user data');
  }
};

export const getUserData = async (): Promise<any | null> => {
  try {
    const userData = await SecureStore.getItemAsync(USER_KEY);
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

export const removeUserData = async (): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync(USER_KEY);
  } catch (error) {
    console.error('Error removing user data:', error);
  }
};

// Clear all auth data
export const clearAuth = async (): Promise<void> => {
  await removeToken();
  await removeUserData();
};

// Auth API Functions
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    console.log(`Attempting login to: ${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`);
    
    const response = await api.post<AuthResponse>(
      API_CONFIG.ENDPOINTS.LOGIN,
      credentials
    );

    if (response.data.success && response.data.token) {
      // Save token and user data
      await saveToken(response.data.token);
      await saveUserData(response.data.employee);
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        throw new Error('Connection timeout. Please check if the server is running.');
      }
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        throw new Error(`Cannot connect to server at ${API_CONFIG.BASE_URL}. Please verify:\n1. Server is running\n2. You're using the correct URL for your platform`);
      }
      const errorResponse = error.response?.data as ErrorResponse;
      throw new Error(errorResponse?.message || 'Login failed. Please try again.');
    }
    throw new Error('Network error. Please check your connection.');
  }
};

export const register = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    console.log(`Attempting registration to: ${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.REGISTER}`);
    
    const response = await api.post<AuthResponse>(
      API_CONFIG.ENDPOINTS.REGISTER,
      data
    );

    if (response.data.success && response.data.token) {
      // Save token and user data
      await saveToken(response.data.token);
      await saveUserData(response.data.employee);
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        throw new Error('Connection timeout. Please check if the server is running.');
      }
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        throw new Error(`Cannot connect to server at ${API_CONFIG.BASE_URL}. Please verify:\n1. Server is running\n2. You're using the correct URL for your platform`);
      }
      const errorResponse = error.response?.data as ErrorResponse;
      throw new Error(errorResponse?.message || 'Registration failed. Please try again.');
    }
    throw new Error('Network error. Please check your connection.');
  }
};

export const getCurrentUser = async (): Promise<any> => {
  try {
    const response = await api.get(API_CONFIG.ENDPOINTS.GET_ME);
    
    if (response.data.success) {
      // Update stored user data
      await saveUserData(response.data.employee);
      return response.data.employee;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching current user:', error);
    return null;
  }
};

export const updatePassword = async (
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await api.put(API_CONFIG.ENDPOINTS.UPDATE_PASSWORD, {
      currentPassword,
      newPassword,
    });

    if (response.data.success && response.data.token) {
      // Update token
      await saveToken(response.data.token);
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorResponse = error.response?.data as ErrorResponse;
      throw new Error(errorResponse?.message || 'Password update failed.');
    }
    throw new Error('Network error. Please check your connection.');
  }
};

export const logout = async (): Promise<void> => {
  try {
    // Call logout endpoint
    await api.post(API_CONFIG.ENDPOINTS.LOGOUT);
  } catch (error) {
    console.error('Error during logout:', error);
  } finally {
    // Clear local storage regardless of API call success
    await clearAuth();
  }
};

// Check if user is authenticated
export const isAuthenticated = async (): Promise<boolean> => {
  const token = await getToken();
  return !!token;
};

export default api;
