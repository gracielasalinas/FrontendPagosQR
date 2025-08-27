'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Login from './component/login/loginComponent';
import Register from './component/registerUser/registerUserComponent';

export default function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode');

  // Si estás en modo login, muestra el componente Login
  if (mode === 'login') {
    return <Login />;
  }

  // Si estás en modo register, muestra el componente Register
  if (mode === 'register') {
    return <Register />;
  }

  // Página principal por defecto
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Bienvenido</h1>
        <p className="text-gray-600 mb-8">Elige una opción para continuar</p>
        <div className="space-y-4">
          <button
            onClick={() => router.push('/?mode=login')}
            className="w-full bg-indigo-600 text-white py-2 px-6 rounded-lg hover:bg-indigo-700 transition"
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => router.push('/?mode=register')}
            className="w-full bg-white text-indigo-600 py-2 px-6 rounded-lg border border-indigo-600 hover:bg-indigo-50 transition"
          >
            Registrarse
          </button>
        </div>
      </div>
    </div>
  );
}