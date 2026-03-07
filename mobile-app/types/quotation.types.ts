import type { Customer } from './customer.types';
import type { Product } from './product.types';

export interface QuotationItem {
  product: string; // ObjectId ref to Product
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  description?: string;
}

// Shape returned when Quotation is fully populated
export interface QuotationItemPopulated extends Omit<QuotationItem, 'product'> {
  product: Product;
}

export interface Quotation {
  _id: string;
  quotationNumber: string;
  customer: string | Customer; // ObjectId or populated Customer
  products: QuotationItem[] | QuotationItemPopulated[];
  otherCharge?: number;
  termsAndCondition?: string;
  date: string;
  total: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateQuotationInput {
  customer: string; // ObjectId
  products: QuotationItem[];
  otherCharge?: number;
  termsAndCondition?: string;
  date?: string;
}

export type UpdateQuotationInput = Partial<CreateQuotationInput>;
