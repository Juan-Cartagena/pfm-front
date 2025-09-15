'use client';

import React, { useEffect, useState } from 'react';
import { ProtectedLayout } from '@/components/layouts/ProtectedLayout';
import { Card } from '@/components/ui/Card';
import { ProfileForm } from '@/components/features/ProfileForm';
import { useAuthStore } from '@/store/authStore';
import { apiClient } from '@/lib/api-client';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiClient.auth.getProfile();
        setUser(response.data);
      } catch (error) {
        toast.error('Error al cargar el perfil');
      } finally {
        setIsLoading(false);
      }
    };

    if (!user) {
      fetchProfile();
    } else {
      setIsLoading(false);
    }
  }, [user, setUser]);

  if (isLoading) {
    return (
      <ProtectedLayout>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </ProtectedLayout>
    );
  }

  return (
    <ProtectedLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mi Perfil</h1>
          <p className="text-gray-600">Actualiza tu información personal</p>
        </div>

        <Card>
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Información de la cuenta
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Email: {user?.email}
            </p>
          </div>
          
          <ProfileForm />
        </Card>
      </div>
    </ProtectedLayout>
  );
}