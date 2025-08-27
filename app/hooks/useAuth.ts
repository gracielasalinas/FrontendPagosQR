import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [isClient, setIsClient] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
    setToken(localStorage.getItem('authToken'));
  }, []);

  return {
    isClient,
    token
  };
};