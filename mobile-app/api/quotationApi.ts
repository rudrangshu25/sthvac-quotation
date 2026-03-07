import api from '../services/authService';
import { API_CONFIG } from '../constants/api';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '../types/api.types';
import type { Quotation, CreateQuotationInput, UpdateQuotationInput } from '../types/quotation.types';

const BASE = API_CONFIG.ENDPOINTS.QUOTATIONS;
const SEARCH = API_CONFIG.ENDPOINTS.QUOTATIONS_SEARCH;
const FILTER = API_CONFIG.ENDPOINTS.QUOTATIONS_FILTER;

export interface QuotationFilterParams extends PaginationParams {
  startDate?: string; // ISO date string
  endDate?: string;   // ISO date string
}

export const quotationApi = {
  /**
   * GET /api/quotations — paginated list (customer + products populated)
   */
  getAll: (params?: PaginationParams) =>
    api.get<PaginatedResponse<Quotation>>(BASE, { params }),

  /**
   * GET /api/quotations/search?q= — search by quotationNumber regex
   */
  search: (q: string, params?: PaginationParams) =>
    api.get<PaginatedResponse<Quotation>>(SEARCH, { params: { q, ...params } }),

  /**
   * GET /api/quotations/filter?startDate=&endDate= — date range filter
   */
  filter: (params: QuotationFilterParams) =>
    api.get<PaginatedResponse<Quotation>>(FILTER, { params }),

  /**
   * GET /api/quotations/:id — fully populated
   */
  getById: (id: string) =>
    api.get<ApiResponse<Quotation>>(`${BASE}/${id}`),

  /**
   * POST /api/quotations — server auto-generates quotationNumber & total
   */
  create: (data: CreateQuotationInput) =>
    api.post<ApiResponse<Quotation>>(BASE, data),

  /**
   * PUT /api/quotations/:id — recalculates total on change
   */
  update: (id: string, data: UpdateQuotationInput) =>
    api.put<ApiResponse<Quotation>>(`${BASE}/${id}`, data),

  /**
   * DELETE /api/quotations/:id
   */
  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`${BASE}/${id}`),

  /**
   * GET /api/quotations/:id/pdf — returns data for PDF generation
   */
  getPdf: (id: string) =>
    api.get<ApiResponse<Quotation>>(`${BASE}/${id}/pdf`),
};
