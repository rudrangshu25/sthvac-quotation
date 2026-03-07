import type { Customer } from './customer.types';
import type { Product } from './product.types';

export type InvoiceStatus = 'unpaid' | 'paid' | 'partially paid' | 'cancelled';

export interface PaidInfo {
  paidDate?: string;
  amount?: number;
  note?: string;
}

export interface InvoiceItem {
  product: string; // ObjectId ref to Product
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  description?: string;
}

// Shape returned when Invoice is fully populated
export interface InvoiceItemPopulated extends Omit<InvoiceItem, 'product'> {
  product: Product;
}

export interface Invoice {
  _id: string;
  invoiceNumber: string;
  customer: string | Customer; // ObjectId or populated Customer
  products: InvoiceItem[] | InvoiceItemPopulated[];
  otherCharge?: number;
  termsAndCondition?: string;
  date: string;
  dueDate?: string;
  total: number;
  status: InvoiceStatus;
  paidInfo?: PaidInfo;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateInvoiceInput {
  customer: string; // ObjectId
  products: InvoiceItem[];
  otherCharge?: number;
  termsAndCondition?: string;
  date?: string;
  dueDate?: string;
  status?: InvoiceStatus;
  paidInfo?: PaidInfo;
}

export type UpdateInvoiceInput = Partial<CreateInvoiceInput>;
