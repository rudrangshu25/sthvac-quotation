import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// S3 Configuration
const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

// Bucket configuration
export const BUCKET_NAME = process.env.S3_BUCKET_NAME || 'st-hvac-production';

// Folder structure constants
export const S3_FOLDERS = {
  USER: 'user',
  BUSINESS_INFO: 'business-info',
  DOCUMENTS: {
    ROOT: 'documents',
    INVOICES: 'documents/invoices',
    PROFORMA_INVOICES: 'documents/proforma-invoices',
    QUOTATIONS: 'documents/quotations',
    DELIVERY_NOTES: 'documents/delivery-notes',
    PURCHASE_ORDERS: 'documents/purchase-orders',
    RECEIPTS: 'documents/receipts',
  },
} as const;

// File type constants
export const USER_FILES = {
  PROFILE_PHOTO: 'profile-photo',
  SIGNATURE: 'signature',
} as const;

export const BUSINESS_FILES = {
  LOGO: 'logo',
  SIGNATURE: 'signature',
  COMPANY_SEAL: 'company-seal',
} as const;

// Document prefixes
export const DOCUMENT_PREFIXES = {
  INVOICE: 'INV',
  PROFORMA_INVOICE: 'PI',
  QUOTATION: 'QUO',
  DELIVERY_NOTE: 'DN',
  PURCHASE_ORDER: 'PO',
  RECEIPT: 'RCP',
} as const;

// Helper functions to generate S3 keys

/**
 * Generate S3 key for user files
 */
export const getUserFileKey = (userId: string, fileType: string, extension: string): string => {
  return `${S3_FOLDERS.USER}/${userId}-${fileType}.${extension}`;
};

/**
 * Generate S3 key for business info files
 */
export const getBusinessFileKey = (businessId: string, fileType: string, extension: string): string => {
  return `${S3_FOLDERS.BUSINESS_INFO}/${businessId}-${fileType}.${extension}`;
};

/**
 * Generate S3 key for document files
 */
export const getDocumentKey = (
  documentType: keyof typeof S3_FOLDERS.DOCUMENTS,
  documentNumber: string,
  prefix: string
): string => {
  if (documentType === 'ROOT') {
    throw new Error('Cannot use ROOT as document type');
  }
  
  const folder = S3_FOLDERS.DOCUMENTS[documentType];
  return `${folder}/${prefix}-${documentNumber}.pdf`;
};

/**
 * Generate S3 key for invoice
 */
export const getInvoiceKey = (invoiceNumber: string): string => {
  return `${S3_FOLDERS.DOCUMENTS.INVOICES}/${DOCUMENT_PREFIXES.INVOICE}-${invoiceNumber}.pdf`;
};

/**
 * Generate S3 key for proforma invoice
 */
export const getProformaInvoiceKey = (invoiceNumber: string): string => {
  return `${S3_FOLDERS.DOCUMENTS.PROFORMA_INVOICES}/${DOCUMENT_PREFIXES.PROFORMA_INVOICE}-${invoiceNumber}.pdf`;
};

/**
 * Generate S3 key for quotation
 */
export const getQuotationKey = (quotationNumber: string): string => {
  return `${S3_FOLDERS.DOCUMENTS.QUOTATIONS}/${DOCUMENT_PREFIXES.QUOTATION}-${quotationNumber}.pdf`;
};

/**
 * Generate S3 key for delivery note
 */
export const getDeliveryNoteKey = (deliveryNoteNumber: string): string => {
  return `${S3_FOLDERS.DOCUMENTS.DELIVERY_NOTES}/${DOCUMENT_PREFIXES.DELIVERY_NOTE}-${deliveryNoteNumber}.pdf`;
};

/**
 * Generate S3 key for purchase order
 */
export const getPurchaseOrderKey = (purchaseOrderNumber: string): string => {
  return `${S3_FOLDERS.DOCUMENTS.PURCHASE_ORDERS}/${DOCUMENT_PREFIXES.PURCHASE_ORDER}-${purchaseOrderNumber}.pdf`;
};

/**
 * Generate S3 key for receipt
 */
export const getReceiptKey = (receiptNumber: string): string => {
  return `${S3_FOLDERS.DOCUMENTS.RECEIPTS}/${DOCUMENT_PREFIXES.RECEIPT}-${receiptNumber}.pdf`;
};

// S3 Operations

/**
 * Upload file to S3
 */
export const uploadToS3 = async (
  key: string,
  body: Buffer | Uint8Array | string,
  contentType: string,
  metadata?: Record<string, string>
): Promise<{ success: boolean; key: string; url: string }> => {
  try {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: body,
      ContentType: contentType,
      Metadata: metadata,
    });

    await s3Client.send(command);

    const url = `https://${BUCKET_NAME}.s3.amazonaws.com/${key}`;
    
    return {
      success: true,
      key,
      url,
    };
  } catch (error) {
    console.error('Error uploading to S3:', error);
    throw new Error(`Failed to upload file to S3: ${error}`);
  }
};

/**
 * Get file from S3
 */
export const getFromS3 = async (key: string): Promise<Buffer> => {
  try {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    const response = await s3Client.send(command);
    const stream = response.Body;

    if (!stream) {
      throw new Error('No data received from S3');
    }

    // Convert stream to buffer
    const chunks: Uint8Array[] = [];
    for await (const chunk of stream as any) {
      chunks.push(chunk);
    }

    return Buffer.concat(chunks);
  } catch (error) {
    console.error('Error getting file from S3:', error);
    throw new Error(`Failed to get file from S3: ${error}`);
  }
};

/**
 * Delete file from S3
 */
export const deleteFromS3 = async (key: string): Promise<{ success: boolean }> => {
  try {
    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    await s3Client.send(command);

    return { success: true };
  } catch (error) {
    console.error('Error deleting from S3:', error);
    throw new Error(`Failed to delete file from S3: ${error}`);
  }
};

/**
 * Generate presigned URL for file download
 */
export const getPresignedUrl = async (
  key: string,
  expiresIn: number = 3600
): Promise<string> => {
  try {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    const url = await getSignedUrl(s3Client, command, { expiresIn });
    return url;
  } catch (error) {
    console.error('Error generating presigned URL:', error);
    throw new Error(`Failed to generate presigned URL: ${error}`);
  }
};

/**
 * Generate presigned URL for file upload
 */
export const getPresignedUploadUrl = async (
  key: string,
  contentType: string,
  expiresIn: number = 3600
): Promise<string> => {
  try {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      ContentType: contentType,
    });

    const url = await getSignedUrl(s3Client, command, { expiresIn });
    return url;
  } catch (error) {
    console.error('Error generating presigned upload URL:', error);
    throw new Error(`Failed to generate presigned upload URL: ${error}`);
  }
};

export default {
  uploadToS3,
  getFromS3,
  deleteFromS3,
  getPresignedUrl,
  getPresignedUploadUrl,
  getUserFileKey,
  getBusinessFileKey,
  getInvoiceKey,
  getProformaInvoiceKey,
  getQuotationKey,
  getDeliveryNoteKey,
  getPurchaseOrderKey,
  getReceiptKey,
};
