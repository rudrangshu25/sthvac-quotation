import mongoose, { Document, Schema } from 'mongoose';

// Interface for Invoice Product Item
export interface IInvoiceProduct {
  product: mongoose.Types.ObjectId;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  description?: string;
}

// Interface for Invoice document
export interface IInvoice extends Document {
  invoiceNumber: string;
  customer: mongoose.Types.ObjectId;
  products: IInvoiceProduct[];
  otherCharge?: number;
  termsAndCondition?: string;
  date: Date;
  dueDate?: Date;
  total: number;
  status: 'unpaid' | 'paid' | 'partially paid' | 'cancelled';
  paidInfo?: {
    paidDate?: Date;
    amount?: number;
    note?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Invoice Schema
const invoiceSchema = new Schema<IInvoice>(
  {
    invoiceNumber: {
      type: String,
      required: [true, 'Please provide an invoice number'],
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
      required: [true, 'Please provide invoice date'],
      default: Date.now,
    },
    dueDate: {
      type: Date,
    },
    total: {
      type: Number,
      required: [true, 'Please provide total'],
      min: [0, 'Total cannot be negative'],
    },
    status: {
      type: String,
      enum: ['unpaid', 'paid', 'partially paid', 'cancelled'],
      default: 'unpaid',
    },
    paidInfo: {
      paidDate: {
        type: Date,
      },
      amount: {
        type: Number,
        min: [0, 'Paid amount cannot be negative'],
      },
      note: {
        type: String,
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Create text index for search
invoiceSchema.index({ invoiceNumber: 'text' });

// Pre-save hook to generate invoice number if not provided
invoiceSchema.pre('save', async function (next) {
  if (!this.invoiceNumber || this.invoiceNumber === '') {
    const count = await mongoose.model('Invoice').countDocuments();
    this.invoiceNumber = `INV-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

const Invoice = mongoose.model<IInvoice>('Invoice', invoiceSchema);

export default Invoice;
