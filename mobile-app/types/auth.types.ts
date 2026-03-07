export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee';
  userId: string;
  department?: string;
  phoneNumber?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'employee';
  phoneNumber?: string;
  userId: string;
  department?: string;
}

export interface UpdatePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}
