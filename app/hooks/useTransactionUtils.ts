// hooks/useTransactionUtils.ts
'use client';

import { useCallback } from 'react';

export const useTransactionUtils = () => {
  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }, []);

  const formatAmount = useCallback((amount: string, currency: string) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency
    }).format(parseFloat(amount));
  }, []);

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'DECLINED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }, []);

  const getStatusText = useCallback((status: string) => {
    const statusMap: { [key: string]: string } = {
      'APPROVED': 'Aprobado',
      'DECLINED': 'Rechazado',
    };
    return statusMap[status] || status;
  }, []);

  const handleViewQR = useCallback((qrCode: string, transactionId: string) => {
    const base64Data = qrCode.split('|||')[0];
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold">Código QR - Transacción</h3>
          <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        <div class="text-center">
          <img src="${base64Data}" alt="Código QR" class="mx-auto w-48 h-48" />
          <p class="mt-4 text-sm text-gray-600 break-all">ID: ${transactionId}</p>
          <button onclick="this.closest('.fixed').remove()" class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Cerrar
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }, []);

  const handleDownloadQR = useCallback((qrCode: string, transactionId: string) => {
    const base64Data = qrCode.split('|||')[0];
    const link = document.createElement('a');
    link.href = base64Data;
    link.download = `qr-${transactionId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return {
    formatDate,
    formatAmount,
    getStatusColor,
    getStatusText,
    handleViewQR,
    handleDownloadQR
  };
};