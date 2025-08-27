// types/transaction.ts
export interface Customer {
  id: number;
}

export interface Transaction {
  id: string;
  amount: string;
  currency: string;
  status: string;
  payment_method: string | null;
  qr_code: string;
  customer: Customer | null;
  created_at: string;
  updated_at: string;
}

export interface PaginationInfo {
  total: number;
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  limit: number;
}

export interface FilterParams {
  status: string;
  page: number;
  limit: number;
}

export interface TransactionsResponse {
  success: boolean;
  data: {
    transactions: Transaction[];
    pagination: PaginationInfo;
  };
  message?: string;
}