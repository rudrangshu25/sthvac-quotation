import api from '../services/authService';
import { API_CONFIG } from '../constants/api';
import type { ApiResponse } from '../types/api.types';
import type { BusinessInfo, CreateBusinessInput, UpdateBusinessInput } from '../types/business.types';

const INFO = API_CONFIG.ENDPOINTS.BUSINESS_INFO;
const LOGO = API_CONFIG.ENDPOINTS.BUSINESS_LOGO;
const SIGNATURE = API_CONFIG.ENDPOINTS.BUSINESS_SIGNATURE;

export const businessApi = {
  /**
   * GET /api/business/info — public, no auth required
   */
  getInfo: () =>
    api.get<ApiResponse<BusinessInfo>>(INFO),

  /**
   * POST /api/business/info — admin only, one-time creation
   */
  create: (data: CreateBusinessInput) =>
    api.post<ApiResponse<BusinessInfo>>(INFO, data),

  /**
   * PUT /api/business/info — admin only
   */
  update: (data: UpdateBusinessInput) =>
    api.put<ApiResponse<BusinessInfo>>(INFO, data),

  /**
   * POST /api/business/logo — admin only, multipart/form-data
   * @param imageUri  local file URI from image picker
   * @param mimeType  e.g. 'image/jpeg'
   */
  uploadLogo: (imageUri: string, mimeType = 'image/jpeg') => {
    const form = new FormData();
    form.append('logo', {
      uri: imageUri,
      type: mimeType,
      name: `logo.${mimeType.split('/')[1]}`,
    } as unknown as Blob);
    return api.post<ApiResponse<BusinessInfo>>(LOGO, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  /**
   * POST /api/business/signature — admin only, multipart/form-data
   * @param imageUri  local file URI from image picker
   * @param mimeType  e.g. 'image/jpeg'
   */
  uploadSignature: (imageUri: string, mimeType = 'image/jpeg') => {
    const form = new FormData();
    form.append('signature', {
      uri: imageUri,
      type: mimeType,
      name: `signature.${mimeType.split('/')[1]}`,
    } as unknown as Blob);
    return api.post<ApiResponse<BusinessInfo>>(SIGNATURE, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
