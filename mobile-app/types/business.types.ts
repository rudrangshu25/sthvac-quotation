export interface BankDetails {
  accountName?: string;
  accountNumber?: string;
  bankName?: string;
  upiId?: string;
}

export interface BusinessFile {
  url: string;
  key: string;
}

export interface BusinessInfo {
  _id: string;
  businessName: string;
  contactName: string;
  email: string;
  phoneNumber: string;
  address1: string;
  address2?: string;
  gstinOrPan?: string;
  state: string;
  logo?: BusinessFile;
  signature?: BusinessFile;
  bankDetails?: BankDetails;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateBusinessInput {
  businessName: string;
  contactName: string;
  email: string;
  phoneNumber: string;
  address1: string;
  address2?: string;
  gstinOrPan?: string;
  state: string;
  bankDetails?: BankDetails;
}

export type UpdateBusinessInput = Partial<CreateBusinessInput>;
