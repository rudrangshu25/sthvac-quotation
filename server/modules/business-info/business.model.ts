import mongoose, { Document, Schema } from 'mongoose';

// Interface for BusinessInfo document
export interface IBusinessInfo extends Document {
  businessName: string;
  contactName: string;
  email: string;
  phoneNumber: string;
  address1: string;
  address2?: string;
  gstinOrPan?: string;
  state: string;
  logo?: {
    url: string;
    key: string;
  };
  signature?: {
    url: string;
    key: string;
  };
  bankDetails?: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    upiId?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// BusinessInfo Schema
const businessInfoSchema = new Schema<IBusinessInfo>(
  {
    businessName: {
      type: String,
      required: [true, 'Please provide a business name'],
      trim: true,
    },
    contactName: {
      type: String,
      required: [true, 'Please provide contact name'],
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
    phoneNumber: {
      type: String,
      required: [true, 'Please provide a phone number'],
      trim: true,
    },
    address1: {
      type: String,
      required: [true, 'Please provide address line 1'],
      trim: true,
    },
    address2: {
      type: String,
      trim: true,
    },
    gstinOrPan: {
      type: String,
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'Please provide state'],
      trim: true,
    },
    logo: {
      url: String,
      key: String,
    },
    signature: {
      url: String,
      key: String,
    },
    bankDetails: {
      accountName: {
        type: String,
        trim: true,
      },
      accountNumber: {
        type: String,
        trim: true,
      },
      bankName: {
        type: String,
        trim: true,
      },
      upiId: {
        type: String,
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

const BusinessInfo = mongoose.model<IBusinessInfo>('BusinessInfo', businessInfoSchema);

export default BusinessInfo;
