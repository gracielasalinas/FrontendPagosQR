'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import { useQRGenerator } from '../../hooks/useQRGenerator';
import { useQRUtils } from '../../hooks/useQRUtils';

const GenerateQR: React.FC = () => {
  const router = useRouter();
  const { isClient, token } = useAuth();
  const { isLoading, error, qrData, generateQR } = useQRGenerator();
  const { downloadQR, copyTransactionId } = useQRUtils();
  
  const [formData, setFormData] = React.useState({
    amount: '',
    currency: 'USD'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      router.push('/?mode=login');
      return;
    }

    const result = await generateQR({
      amount: parseFloat(formData.amount),
      currency: formData.currency
    }, token);

    if (!result.success && result.error === 'No autenticado') {
      router.push('/?mode=login');
    }
  };

  const handleDownloadQR = () => {
    if (!qrData?.qrImage || !qrData?.transactionId) return;
    downloadQR(qrData.qrImage, qrData.transactionId);
  };

  const handleCopyTransactionId = () => {
    if (!qrData?.transactionId) return;
    copyTransactionId(qrData.transactionId);
  };

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Generar Código QR</h1>
          <p className="text-gray-600">Crea un código QR para recibir pagos</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                  Monto
                </label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">
                  Moneda
                </label>
                <select
                  id="currency"
                  name="currency"
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  value={formData.currency}
                  onChange={handleInputChange}
                >
                  <option value="USD">USD - Dólar estadounidense</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="COP">COP - Peso colombiano</option>
                  <option value="MXN">MXN - Peso mexicano</option>
                </select>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none disabled:hover:translate-y-0 flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generando QR...
                  </>
                ) : (
                  'Generar Código QR'
                )}
              </button>
            </div>
          </form>
        </div>

        {qrData && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Código QR Generado</h2>
              <p className="text-gray-600">Este código QR expira el {new Date(qrData.expirationTime).toLocaleString()}</p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col items-center">
                <div className="w-64 h-64 border border-gray-200 rounded-lg p-4 flex items-center justify-center">
                  <Image
                    src={qrData.qrImage}
                    alt="Código QR de pago"
                    width={256}
                    height={256}
                    className="object-contain"
                  />
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleDownloadQR}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition"
                  >
                    Descargar QR
                  </button>
                </div>
              </div>

              <div className="flex-1">
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h3 className="font-medium text-gray-700 mb-2">Detalles de la transacción</h3>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">ID de transacción:</span>
                      <div className="flex items-center">
                        <span className="font-mono text-sm">{qrData.transactionId}</span>
                        <button
                          onClick={handleCopyTransactionId}
                          className="ml-2 text-indigo-600 hover:text-indigo-800"
                          title="Copiar ID"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Monto:</span>
                      <span className="font-medium">{qrData.qrData.amount} {qrData.qrData.currency}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Estado:</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                        QR_GENERATED
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Generado:</span>
                      <span>{new Date(qrData.qrData.timestamp).toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Expira:</span>
                      <span>{new Date(qrData.expirationTime).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4">
                  <h3 className="font-medium text-yellow-800 mb-2">Instrucciones</h3>
                  <p className="text-yellow-700 text-sm">
                    Comparte este código QR con tus clientes para que puedan escanearlo y realizar el pago.
                    El código expirará automáticamente después de la fecha indicada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerateQR;