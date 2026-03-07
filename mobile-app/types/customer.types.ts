export interface Customer {
  _id: string;
  name: string;
  companyName?: string;
  email: string;
  mobile: string;
  address1: string;
  address2?: string;
  gstin?: string;
  state: string;
  shippingAddress?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCustomerInput {
  name: string;
  companyName?: string;
  email: string;
  mobile: string;
  address1: string;
  address2?: string;
  gstin?: string;
  state: string;
  shippingAddress?: string;
}

export type UpdateCustomerInput = Partial<CreateCustomerInput>;
