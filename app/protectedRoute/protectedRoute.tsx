// components/ProtectedRoute.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'merchant' | 'customer';
}

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  phone_number: string;
  created_at: string;
}

// Función para verificar si el token está expirado
const isTokenExpired = (token: string): boolean => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const decoded = JSON.parse(jsonPayload);
    
    if (!decoded.exp) return true;
    
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  } catch (error) {
    return true;
  }
};

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('authToken');
      const userDataStr = localStorage.getItem('userData');
      
      // Si no hay token o datos de usuario, redirigir al login
      if (!token || !userDataStr) {
        router.push('/?mode=login');
        return;
      }

      // Verificar expiración del token
      if (isTokenExpired(token)) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        router.push('/?mode=login');
        return;
      }

      try {
        const userData: UserData = JSON.parse(userDataStr);
        
        // Verificar el rol si se especificó uno requerido
        if (requiredRole && userData.role !== requiredRole) {
          router.push('/unauthorized');
          return;
        }
        
        setIsAuthorized(true);
      } catch (error) {
        // Si hay error al parsear los datos, limpiar y redirigir
        console.error('Error parsing user data:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        router.push('/?mode=login');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router, requiredRole]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return isAuthorized ? <>{children}</> : null;
};

export default ProtectedRoute;