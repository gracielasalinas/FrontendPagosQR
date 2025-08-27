import { useRouter } from 'next/navigation';

export function useLogout() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        console.log('No hay token de sesión');
        router.push('/?mode=login');
        return;
      }

      const response = await fetch('http://192.168.1.12:3000/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Sesión cerrada exitosamente:', data.message);
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
      } else {
        console.error('Error al cerrar sesión:', data.error);
      }

      router.push('/?mode=login');

    } catch (error) {
      console.error('Error en el proceso de logout:', error);
      localStorage.removeItem('token');
      router.push('/?mode=login');
    }
  };

  return handleLogout;
}