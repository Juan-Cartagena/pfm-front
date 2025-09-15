'use client';

import React, { useState } from 'react';
import { ProtectedLayout } from '@/components/layouts/ProtectedLayout';
import { TransactionList } from '@/components/features/TransactionList';
import { TransactionModal } from '@/components/features/TransactionModal';
import { TransactionFilters } from '@/components/features/TransactionFilters';
import { useTransactions, Transaction } from '@/hooks/useTransactions';
import { apiClient } from '@/lib/api-client';
import toast from 'react-hot-toast';

export default function TransactionsPage() {
  const { 
    transactions, 
    isLoading,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction 
  } = useTransactions();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSave = async (data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingTransaction) {
      await updateTransaction(editingTransaction.id, data);
    } else {
      await createTransaction(data);
    }
    setIsModalOpen(false);
  };

  const handleExport = async (startDate: string, endDate: string) => {
    try {
      const response = await apiClient.reports.generateCSV({ startDate, endDate });
      
      // Crear un blob y descargar el archivo
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transacciones_${startDate}_${endDate}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success('Reporte descargado exitosamente');
    } catch (error) {
      toast.error('Error al generar el reporte');
    }
  };

  return (
    <ProtectedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transacciones</h1>
          <p className="text-gray-600">Administra todas tus transacciones</p>
        </div>

        <TransactionFilters 
          onFilter={fetchTransactions}
          onExport={handleExport}
        />

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <TransactionList
            transactions={transactions}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={deleteTransaction}
          />
        )}

        {isModalOpen && (
          <TransactionModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
            transaction={editingTransaction}
          />
        )}
      </div>
    </ProtectedLayout>
  );
}