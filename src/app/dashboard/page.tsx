'use client';

import React, { useState } from 'react';
import { ProtectedLayout } from '@/components/layouts/ProtectedLayout';
import { SummaryCards } from '@/components/features/SummaryCards';
import { ExpensesPieChart } from '@/components/features/ExpensesPieChart';
import { TransactionList } from '@/components/features/TransactionList';
import { TransactionModal } from '@/components/features/TransactionModal';
import { useTransactions, Transaction } from '@/hooks/useTransactions';

export default function DashboardPage() {
  const { 
    transactions, 
    summary, 
    isLoading,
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

  return (
    <ProtectedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Resumen de tus finanzas personales</p>
        </div>

        <SummaryCards summary={summary} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions.slice(0, 10)}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={deleteTransaction}
            />
          </div>
          <div>
            <ExpensesPieChart 
              expensesByCategory={summary?.expensesByCategory || {}} 
            />
          </div>
        </div>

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