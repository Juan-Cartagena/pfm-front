'use client';

import React from 'react';
import Link from 'next/link';
import { LoginForm } from '@/components/features/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">El Arca</h1>
          <p className="text-gray-600">Bienvenido de nuevo</p>
        </div>

        <div className="flex border-b border-gray-200 mb-6">
          <button className="flex-1 pb-4 text-center font-medium text-blue-600 border-b-2 border-blue-600">
            Iniciar Sesión
          </button>
          <Link href="/register" className="flex-1 pb-4 text-center font-medium text-gray-500 hover:text-gray-700">
            Registro
          </Link>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}