'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface RegisterData {
  nombres: string;
  correo: string;
  password: string;
  role: 'customer' | 'merchant';
  additionalData: {
    date_of_birth?: string;
    document_type?: string;
    document_number?: string;
    business_name?: string;
    tax_id?: string;
    address?: string;
    category?: string;
    bank_account?: string;
  };
}

interface ApiResponse {
  success: boolean;
  message: string;
  data?: {
    user: {
      id: string;
      nombres: string;
      correo: string;
      role: 'customer' | 'merchant';
    };
    registerUser: unknown;
    specificRecord: unknown;
  };
  error?: string;
}

const Register: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterData>({
    nombres: '',
    correo: '',
    password: '',
    role: 'customer',
    additionalData: {}
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'basic' | 'additional'>('basic');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name in formData) {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    } else if (name.startsWith('additionalData.')) {
      const fieldName = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        additionalData: {
          ...prev.additionalData,
          [fieldName]: value
        }
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://192.168.1.12:3000/api/register/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      console.log('Response:', response);

      const result: ApiResponse = await response.json();

      if (result.success) {
        alert(result.message);
        router.push('/?mode=login');
      } else {
        setError(result.error || 'Error en el registro');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Crea tu cuenta</h1>
          <p className="text-gray-600">Únete a nuestra plataforma y comienza a disfrutar de nuestros servicios</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Panel lateral */}
            <div className="md:w-1/3 bg-gradient-to-b from-indigo-600 to-purple-700 p-8 text-white">
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Información requerida</h2>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${activeSection === 'basic' ? 'bg-white text-indigo-600' : 'bg-indigo-500'}`}>
                      1
                    </div>
                    <span>Datos básicos</span>
                  </li>
                  <li className="flex items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${activeSection === 'additional' ? 'bg-white text-indigo-600' : 'bg-indigo-500'}`}>
                      2
                    </div>
                    <span>Información adicional</span>
                  </li>
                </ul>
              </div>
              
              <div className="mt-16">
                <h3 className="text-lg font-medium mb-4">¿Por qué registrarse?</h3>
                <ul className="space-y-2 text-indigo-100">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Acceso a todos nuestros servicios</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Experiencia personalizada</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Gestión segura de tu información</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Formulario */}
            <div className="md:w-2/3 p-8">
              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                {/* Sección de datos básicos */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">Datos básicos de la cuenta</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label htmlFor="nombres" className="block text-sm font-medium text-gray-700 mb-1">
                        Nombres completos
                      </label>
                      <input
                        id="nombres"
                        name="nombres"
                        type="text"
                        required
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="Ingresa tus nombres completos"
                        value={formData.nombres}
                        onChange={handleInputChange}
                        onFocus={() => setActiveSection('basic')}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="correo" className="block text-sm font-medium text-gray-700 mb-1">
                        Correo electrónico
                      </label>
                      <input
                        id="correo"
                        name="correo"
                        type="email"
                        required
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="ejemplo@correo.com"
                        value={formData.correo}
                        onChange={handleInputChange}
                        onFocus={() => setActiveSection('basic')}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                        Contraseña
                      </label>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="Crea una contraseña segura"
                        value={formData.password}
                        onChange={handleInputChange}
                        onFocus={() => setActiveSection('basic')}
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                        Tipo de usuario
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <div 
                          className={`border rounded-lg p-4 cursor-pointer transition ${formData.role === 'customer' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}
                          onClick={() => {
                            setFormData(prev => ({...prev, role: 'customer'}));
                            setActiveSection('additional');
                          }}
                        >
                          <div className="flex items-center">
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${formData.role === 'customer' ? 'border-indigo-500 bg-indigo-500' : 'border-gray-400'}`}>
                              {formData.role === 'customer' && (
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              )}
                            </div>
                            <span className="font-medium">Cliente</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-2">Quiero comprar productos y servicios</p>
                        </div>
                        
                        <div 
                          className={`border rounded-lg p-4 cursor-pointer transition ${formData.role === 'merchant' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}
                          onClick={() => {
                            setFormData(prev => ({...prev, role: 'merchant'}));
                            setActiveSection('additional');
                          }}
                        >
                          <div className="flex items-center">
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${formData.role === 'merchant' ? 'border-indigo-500 bg-indigo-500' : 'border-gray-400'}`}>
                              {formData.role === 'merchant' && (
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              )}
                            </div>
                            <span className="font-medium">Comerciante</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-2">Quiero vender productos y servicios</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Campos adicionales según el tipo de usuario */}
                <div onFocus={() => setActiveSection('additional')}>
                  {formData.role === 'customer' && (
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">Información adicional del cliente</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 mb-1">
                            Fecha de nacimiento
                          </label>
                          <input
                            id="date_of_birth"
                            name="additionalData.date_of_birth"
                            type="date"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="document_type" className="block text-sm font-medium text-gray-700 mb-1">
                            Tipo de documento
                          </label>
                          <select
                            id="document_type"
                            name="additionalData.document_type"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            onChange={handleInputChange}
                          >
                            <option value="">Seleccionar tipo</option>
                            <option value="DNI">DNI</option>
                            <option value="Pasaporte">Pasaporte</option>
                            <option value="Cédula">Cédula</option>
                          </select>
                        </div>
                        
                        <div className="md:col-span-2">
                          <label htmlFor="document_number" className="block text-sm font-medium text-gray-700 mb-1">
                            Número de documento
                          </label>
                          <input
                            id="document_number"
                            name="additionalData.document_number"
                            type="text"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="Ingresa tu número de documento"
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {formData.role === 'merchant' && (
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">Información del comercio</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <label htmlFor="business_name" className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre del negocio
                          </label>
                          <input
                            id="business_name"
                            name="additionalData.business_name"
                            type="text"
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="Nombre oficial de tu negocio"
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="tax_id" className="block text-sm font-medium text-gray-700 mb-1">
                            RUC/Identificación tributaria
                          </label>
                          <input
                            id="tax_id"
                            name="additionalData.tax_id"
                            type="text"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="Número de identificación tributaria"
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            Categoría
                          </label>
                          <input
                            id="category"
                            name="additionalData.category"
                            type="text"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="Categoría de tu negocio"
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="md:col-span-2">
                          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                            Dirección
                          </label>
                          <input
                            id="address"
                            name="additionalData.address"
                            type="text"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="Dirección de tu negocio"
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="md:col-span-2">
                          <label htmlFor="bank_account" className="block text-sm font-medium text-gray-700 mb-1">
                            Cuenta bancaria
                          </label>
                          <input
                            id="bank_account"
                            name="additionalData.bank_account"
                            type="text"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="Número de cuenta bancaria"
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => router.push('/?mode=login')}
                    className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center"
                  >
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Volver al login
                  </button>
                  
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2.5 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none disabled:hover:translate-y-0 flex items-center"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Procesando...
                      </>
                    ) : (
                      <>
                        Completar registro
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        
        <p className="text-center text-gray-500 text-sm mt-6">
          ¿Ya tienes una cuenta?{' '}
          <button onClick={() => router.push('/?mode=login')} className="text-indigo-600 hover:text-indigo-800 font-medium">
            Inicia sesión aquí
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;