import { useState } from 'react';
import { LoginData, ApiResponse, LoginSuccessData } from '../interface/auth';

export const useAuths = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Función para enviar mensajes a React Native
  const sendMessageToReactNative = (message: Record<string, unknown> | string) => {
    if (typeof window !== 'undefined' && window.ReactNativeWebView) {
      const messageString = typeof message === 'string' ? message : JSON.stringify(message);
      window.ReactNativeWebView.postMessage(messageString);
    }
  };

  const login = async (formData: LoginData): Promise<ApiResponse | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://192.168.1.12:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result: ApiResponse = await response.json();

      if (result.success && result.token && result.user) {
        // Guardar token en localStorage
        localStorage.setItem('authToken', result.token);

        // Guardar información del usuario en localStorage
        const userData = {
          id: result.user.id,
          email: result.user.email,
          role: result.user.role,
          name: result.user.name,
          phone_number: result.user.phone_number,
          created_at: result.user.created_at
        };

        localStorage.setItem('userData', JSON.stringify(userData));

        // ENVIAR DATOS COMPLETOS A REACT NATIVE
        const messageData: LoginSuccessData = {
          action: 'LOGIN_SUCCESS',
          user: {
            id: result.user.id,
            role: result.user.role,
            isAuthenticated: true,
            token: result.token,
            email: result.user.email,
            name: result.user.name
          }
        };
        
        sendMessageToReactNative(messageData);
      } else {
        setError(result.message || 'Error en el inicio de sesión');
      }

      return result;
    } catch (err) {
      setError('Error de conexión con el servidor');
      console.error('Error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    login,
    setError
  };
};