import api from '../services/authService';
import { API_CONFIG } from '../constants/api';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '../types/api.types';
import type { Customer, CreateCustomerInput, UpdateCustomerInput } from '../types/customer.types';

const BASE = API_CONFIG.ENDPOINTS.CUSTOMERS;
const SEARCH = API_CONFIG.ENDPOINTS.CUSTOMERS_SEARCH;

export const customerApi = {
  /**
   * GET /api/customers — paginated list
   */
  getAll: (params?: PaginationParams) =>
    api.get<PaginatedResponse<Customer>>(BASE, { params }),

  /**
   * GET /api/customers/search?q= — full-text + field regex search
   */
  search: (q: string, params?: PaginationParams) =>
    api.get<PaginatedResponse<Customer>>(SEARCH, { params: { q, ...params } }),

  /**
   * GET /api/customers/:id
   */
  getById: (id: string) =>
    api.get<ApiResponse<Customer>>(`${BASE}/${id}`),

  /**
   * POST /api/customers
   */
  create: (data: CreateCustomerInput) =>
    api.post<ApiResponse<Customer>>(BASE, data),

  /**
   * PUT /api/customers/:id
   */
  update: (id: string, data: UpdateCustomerInput) =>
    api.put<ApiResponse<Customer>>(`${BASE}/${id}`, data),

  /**
   * DELETE /api/customers/:id
   */
  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`${BASE}/${id}`),
};
