import api from '../services/authService';
import { API_CONFIG } from '../constants/api';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '../types/api.types';
import type { Invoice, InvoiceStatus, CreateInvoiceInput, UpdateInvoiceInput } from '../types/invoice.types';

const BASE = API_CONFIG.ENDPOINTS.INVOICES;
const SEARCH = API_CONFIG.ENDPOINTS.INVOICES_SEARCH;
const FILTER = API_CONFIG.ENDPOINTS.INVOICES_FILTER;

export interface InvoiceFilterParams extends PaginationParams {
  status?: InvoiceStatus;
}

export const invoiceApi = {
  /**
   * GET /api/invoices — paginated list (customer + products populated)
   */
  getAll: (params?: PaginationParams) =>
    api.get<PaginatedResponse<Invoice>>(BASE, { params }),

  /**
   * GET /api/invoices/search?q= — search by invoiceNumber regex
   */
  search: (q: string, params?: PaginationParams) =>
    api.get<PaginatedResponse<Invoice>>(SEARCH, { params: { q, ...params } }),

  /**
   * GET /api/invoices/filter?status= — filter by payment status
   */
  filter: (params: InvoiceFilterParams) =>
    api.get<PaginatedResponse<Invoice>>(FILTER, { params }),

  /**
   * GET /api/invoices/:id — fully populated
   */
  getById: (id: string) =>
    api.get<ApiResponse<Invoice>>(`${BASE}/${id}`),

  /**
   * POST /api/invoices — server auto-generates invoiceNumber & total
   */
  create: (data: CreateInvoiceInput) =>
    api.post<ApiResponse<Invoice>>(BASE, data),

  /**
   * PUT /api/invoices/:id — recalculates total on change
   */
  update: (id: string, data: UpdateInvoiceInput) =>
    api.put<ApiResponse<Invoice>>(`${BASE}/${id}`, data),

  /**
   * DELETE /api/invoices/:id — admin only
   */
  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`${BASE}/${id}`),

  /**
   * GET /api/invoices/:id/pdf — returns data for PDF generation
   */
  getPdf: (id: string) =>
    api.get<ApiResponse<Invoice>>(`${BASE}/${id}/pdf`),
};
