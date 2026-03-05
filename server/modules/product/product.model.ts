import mongoose, { Document, Schema } from 'mongoose';

// Interface for Product document
export interface IProduct extends Document {
  name: string;
  price: number;
  unitOfMeasure: string;
  gstPercentage: number;
  description?: string;
  hsn?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Product Schema
const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please provide price'],
      min: [0, 'Price cannot be negative'],
    },
    unitOfMeasure: {
      type: String,
      required: [true, 'Please provide unit of measurement'],
      trim: true,
    },
    gstPercentage: {
      type: Number,
      required: [true, 'Please provide GST percentage'],
      min: [0, 'GST percentage cannot be negative'],
      max: [100, 'GST percentage cannot exceed 100%'],
    },
    description: {
      type: String,
      trim: true,
    },
    hsn: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for better search performance
productSchema.index({ name: 'text', description: 'text' });

// Virtual for calculating price with GST
productSchema.virtual('priceWithGst').get(function () {
  return this.price * (1 + this.gstPercentage / 100);
});

// Ensure virtuals are included in JSON
productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

const Product = mongoose.model<IProduct>('Product', productSchema);

export default Product;
