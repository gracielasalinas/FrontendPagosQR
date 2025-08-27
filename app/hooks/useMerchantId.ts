// hooks/useMerchantId.ts
'use client';

import { useCallback } from 'react';

export const useMerchantId = () => {
  const getMerchantIdFromToken = useCallback((): string | null => {
    try {
      if (typeof window === 'undefined') return null;

      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        console.error('No authToken found in localStorage');
        return null;
      }

      const payloadBase64 = authToken.split('.')[1];
      if (!payloadBase64) {
        console.error('Invalid JWT token format');
        return null;
      }

      const payloadJson = decodeURIComponent(
        atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'))
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      const payload = JSON.parse(payloadJson);

      if (!payload.merchantId) {
        console.error('merchantId not found in token payload:', payload);
        return null;
      }

      return payload.merchantId.toString();
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }, []);

  return { getMerchantIdFromToken };
};