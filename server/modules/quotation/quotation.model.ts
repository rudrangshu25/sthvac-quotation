import mongoose, { Document, Schema } from 'mongoose';

// Interface for Quotation Product Item
export interface IQuotationProduct {
  product: mongoose.Types.ObjectId;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  description?: string;
}

// Interface for Quotation document
export interface IQuotation extends Document {
  quotationNumber: string;
  customer: mongoose.Types.ObjectId;
  products: IQuotationProduct[];
  otherCharge?: number;
  termsAndCondition?: string;
  date: Date;
  total: number;
  createdAt: Date;
  updatedAt: Date;
}

// Quotation Schema
const quotationSchema = new Schema<IQuotation>(
  {
    quotationNumber: {
      type: String,
      required: [true, 'Please provide a quotation number'],
      unique: true,
      trim: true,
    },
    customer: {
      type: Schema.Types.ObjectId,
      ref: 'Customer',
      required: [true, 'Please provide a customer'],
    },
    products: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
        },
        productName: {
          type: String,
          required: [true, 'Please provide product name'],
          trim: true,
        },
        quantity: {
          type: Number,
          required: [true, 'Please provide quantity'],
          min: [1, 'Quantity must be at least 1'],
        },
        unitPrice: {
          type: Number,
          required: [true, 'Please provide unit price'],
          min: [0, 'Unit price cannot be negative'],
        },
        totalPrice: {
          type: Number,
          required: [true, 'Please provide total price'],
        },
        description: {
          type: String,
          trim: true,
        },
      },
    ],
    otherCharge: {
      type: Number,
      default: 0,
      min: [0, 'Other charge cannot be negative'],
    },
    termsAndCondition: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Please provide quotation date'],
      default: Date.now,
    },
    total: {
      type: Number,
      required: [true, 'Please provide total'],
      min: [0, 'Total cannot be negative'],
    },
  },
  {
    timestamps: true,
  }
);

// Create text index for search
quotationSchema.index({ quotationNumber: 'text' });

// Pre-save hook to generate quotation number if not provided
quotationSchema.pre('save', async function (next) {
  if (!this.quotationNumber || this.quotationNumber === '') {
    const count = await mongoose.model('Quotation').countDocuments();
    this.quotationNumber = `QUO-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

const Quotation = mongoose.model<IQuotation>('Quotation', quotationSchema);

export default Quotation;
