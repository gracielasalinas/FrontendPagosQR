// hooks/useTransactions.ts
'use client';

import { useState, useCallback } from 'react';
import { Transaction, PaginationInfo, FilterParams, TransactionsResponse } from '../interface/transaction';
import { useMerchantId } from './useMerchantId';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { getMerchantIdFromToken } = useMerchantId();

  const fetchTransactions = useCallback(async (filters: FilterParams) => {
    try {
      setLoading(true);
      setError(null);

      const merchantId = getMerchantIdFromToken();
      if (!merchantId) {
        throw new Error('No se pudo obtener el ID del merchant. Por favor, inicia sesión nuevamente.');
      }

      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) queryParams.append(key, value.toString());
      });

      const authToken = localStorage.getItem('authToken');
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };

      if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
      }

      const response = await fetch(
        `http://192.168.1.12:3000/api/payments/merchant/${merchantId}/qrs?${queryParams}`,
        {
          headers,
          credentials: 'include'
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${response.statusText}. ${errorText}`);
      }

      const data: TransactionsResponse = await response.json();

      if (data.success) {
        setTransactions(data.data.transactions);
        setPagination(data.data.pagination);
        return { success: true, data: data.data };
      } else {
        throw new Error(data.message || 'Error en la respuesta del servidor');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido al cargar las transacciones';
      setError(errorMessage);
      console.error('Error fetching transactions:', err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [getMerchantIdFromToken]);

  return {
    transactions,
    pagination,
    loading,
    error,
    fetchTransactions,
    setTransactions,
    setPagination,
    setLoading,
    setError
  };
};