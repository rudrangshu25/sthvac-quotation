import mongoose, { Document, Schema } from 'mongoose';

// Interface for Customer document
export interface ICustomer extends Document {
  name: string;
  companyName?: string;
  email: string;
  mobile: string;
  address1: string;
  address2?: string;
  gstin?: string;
  state: string;
  shippingAddress?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Customer Schema
const customerSchema = new Schema<ICustomer>(
  {
    name: {
      type: String,
      required: [true, 'Please provide customer name'],
      trim: true,
    },
    companyName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email',
      ],
    },
    mobile: {
      type: String,
      required: [true, 'Please provide a mobile number'],
      trim: true,
    },
    address1: {
      type: String,
      required: [true, 'Please provide address'],
      trim: true,
    },
    address2: {
      type: String,
      trim: true,
    },
    gstin: {
      type: String,
      trim: true,
      uppercase: true,
    },
    state: {
      type: String,
      required: [true, 'Please provide state'],
      trim: true,
    },
    shippingAddress: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better search performance
customerSchema.index({ email: 1 });
customerSchema.index({ mobile: 1 });
customerSchema.index({ name: 'text', companyName: 'text', email: 'text' });

const Customer = mongoose.model<ICustomer>('Customer', customerSchema);

export default Customer;
