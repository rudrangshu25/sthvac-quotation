export interface Product {
  _id: string;
  name: string;
  price: number;
  unitOfMeasure: string;
  gstPercentage: number;
  description?: string;
  hsn?: string;
  priceWithGst?: number; // virtual field computed by server
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProductInput {
  name: string;
  price: number;
  unitOfMeasure: string;
  gstPercentage: number;
  description?: string;
  hsn?: string;
}

export type UpdateProductInput = Partial<CreateProductInput>;
