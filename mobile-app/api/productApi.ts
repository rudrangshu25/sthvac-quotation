import api from '../services/authService';
import { API_CONFIG } from '../constants/api';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '../types/api.types';
import type { Product, CreateProductInput, UpdateProductInput } from '../types/product.types';

const BASE = API_CONFIG.ENDPOINTS.PRODUCTS;
const SEARCH = API_CONFIG.ENDPOINTS.PRODUCTS_SEARCH;

export const productApi = {
  /**
   * GET /api/products — paginated list
   */
  getAll: (params?: PaginationParams) =>
    api.get<PaginatedResponse<Product>>(BASE, { params }),

  /**
   * GET /api/products/search?q= — full-text + HSN regex search
   */
  search: (q: string, params?: PaginationParams) =>
    api.get<PaginatedResponse<Product>>(SEARCH, { params: { q, ...params } }),

  /**
   * GET /api/products/:id
   */
  getById: (id: string) =>
    api.get<ApiResponse<Product>>(`${BASE}/${id}`),

  /**
   * POST /api/products
   */
  create: (data: CreateProductInput) =>
    api.post<ApiResponse<Product>>(BASE, data),

  /**
   * PUT /api/products/:id
   */
  update: (id: string, data: UpdateProductInput) =>
    api.put<ApiResponse<Product>>(`${BASE}/${id}`, data),

  /**
   * DELETE /api/products/:id
   */
  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`${BASE}/${id}`),
};
