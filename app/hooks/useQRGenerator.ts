import { useState } from 'react';
import { QRData, GenerateQRRequest, ApiResponse } from '../interface/qrDataDetail';

export const useQRGenerator = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [qrData, setQrData] = useState<QRData | null>(null);

  const generateQR = async (requestData: GenerateQRRequest, token: string | null) => {
    if (!token) {
      setError('No estás autenticado. Por favor inicia sesión primero.');
      return { success: false, error: 'No autenticado' };
    }

    setIsLoading(true);
    setError(null);
    setQrData(null);

    try {
      const response = await fetch('http://192.168.1.12:3000/api/payments/qr/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(requestData),
      });

      const result: ApiResponse = await response.json();

      if (result.success && result.transactionId && result.qrImage && result.qrData) {
        const qrImageParts = result.qrImage.split('|||');
        const cleanQrImage = qrImageParts[0];

        const newQRData: QRData = {
          transactionId: result.transactionId,
          qrData: result.qrData,
          qrImage: cleanQrImage,
          expirationTime: result.expirationTime || new Date(Date.now() + 15 * 60 * 1000).toISOString()
        };

        setQrData(newQRData);
        return { success: true, data: newQRData };
      } else {
        const errorMessage = result.message || 'Error al generar el código QR';
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (err) {
      const errorMessage = 'Error de conexión con el servidor';
      setError(errorMessage);
      console.error('Error:', err);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setQrData(null);
    setError(null);
    setIsLoading(false);
  };

  return {
    isLoading,
    error,
    qrData,
    generateQR,
    reset
  };
};