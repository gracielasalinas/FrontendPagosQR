'use client';
import HistoryQRCustomer from '@/app/component/paymentHistory/paymentHistory';
import ProtectedRoute from '@/app/protectedRoute/protectedRoute';
import { useLogout } from '@/app/hooks/useLogout';
import { useTabNavigation } from '@/app/hooks/useTabNavigation';
import { isMobile } from 'react-device-detect';
import { useEffect } from 'react';

// Extender la interfaz Window para TypeScript
declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (message: string) => void;
    };
  }
}

export default function CustomerDashboard() {
  const { activeTab, changeTab } = useTabNavigation<'scan' | 'history'>('history');
  const handleLogout = useLogout();

  // Función para activar la cámara que se comunica con React Native
  const activateCamera = () => {
    if (window.ReactNativeWebView) {
      // Enviar mensaje a React Native
      window.ReactNativeWebView.postMessage(
        JSON.stringify({
          type: 'ACTIVATE_CAMERA',
          data: { action: 'open_camera' }
        })
      );
    } else {
      console.log('No está en entorno React Native');
      // Aquí puedes agregar comportamiento alternativo para navegador web
      alert('Funcionalidad de cámara solo disponible en la app móvil');
    }
  };

  // Escuchar mensajes desde React Native (opcional)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        // Para mayor seguridad, verifica el origen del mensaje
        // if (event.origin !== 'https://tu-dominio.com') return;
        
        const message = JSON.parse(event.data);
        
        if (message.type === 'CAMERA_RESULT') {
          console.log('Resultado de la cámara:', message.data);
          // Aquí puedes procesar el resultado del escaneo
          if (message.data.success) {
            alert(`Pago exitoso: ${message.data.message}`);
          } else {
            alert(`Error: ${message.data.message}`);
          }
        }
      } catch (error) {
        console.error('Error parsing message from React Native:', error);
      }
    };

    window.addEventListener('message', handleMessage);
    
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <ProtectedRoute requiredRole="customer">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold">Panel de Cliente</h1>
              <p className="text-blue-100 mt-1">Gestiona tus pagos con QR</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 py-2 px-4 rounded-lg transition-all duration-300 backdrop-blur-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
              Salir
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 bg-white">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {isMobile && (
                <button
                  onClick={() => changeTab('scan')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-all duration-300 ${
                    activeTab === 'scan'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                  Escanear QR
                </button>
              )}
              <button
                onClick={() => changeTab('history')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'history'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                Historial de Pagos
              </button>
            </nav>
          </div>

          {/* Contenido de las tabs */}
          <div className="p-6 bg-gray-50 min-h-[400px]">
            {activeTab === 'scan' && isMobile && (
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Escanear QR</h2>
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                  <p className="text-gray-500 text-center">Funcionalidad de escaneo de QR para móviles</p>
                  <button 
                    onClick={activateCamera}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Activar Cámara
                  </button>
                </div>
              </div>
            )}
            {activeTab === 'history' && <HistoryQRCustomer/>}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}