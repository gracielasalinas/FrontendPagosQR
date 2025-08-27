export interface QRDataDetail {
  transactionId: string;
  amount: number;
  currency: string;
  merchantId: string;
  timestamp: string;
  expirationTime: string;
}

export interface QRData {
  transactionId: string;
  qrData: QRDataDetail;
  qrImage: string;
  expirationTime: string;
}

export interface ApiResponse {
  success: boolean;
  message?: string;
  transactionId?: string;
  qrData?: QRDataDetail;
  qrImage?: string;
  expirationTime?: string;
}

export interface GenerateQRRequest {
  amount: number;
  currency: string;
}

