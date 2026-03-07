export const APP_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 50,
  DEBOUNCE_DELAY: 300,
  IMAGE_UPLOAD_MAX_SIZE: 5 * 1024 * 1024, // 5 MB
  ACCEPTED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg'],
} as const;

export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 10,
};

export const INVOICE_STATUS = {
  UNPAID: 'unpaid',
  PAID: 'paid',
  PARTIALLY_PAID: 'partially paid',
  CANCELLED: 'cancelled',
} as const;

export type InvoiceStatus = (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS];

export const USER_ROLES = {
  ADMIN: 'admin',
  EMPLOYEE: 'employee',
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];
