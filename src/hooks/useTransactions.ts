import { useState, useEffect, useCallback } from 'react';
import { apiClient, TransactionFilters } from '@/lib/api-client';
import toast from 'react-hot-toast';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  expensesByCategory: Record<string, number>;
}

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async (filters?: TransactionFilters) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.transactions.getAll(filters);
      setTransactions(response.data);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al cargar transacciones';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchSummary = useCallback(async () => {
    try {
      const response = await apiClient.analytics.getSummary();
      setSummary(response.data);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al cargar resumen';
      toast.error(message);
    }
  }, []);

  const createTransaction = async (data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await apiClient.transactions.create(data);
      await fetchTransactions();
      await fetchSummary();
      toast.success('Transacción creada exitosamente');
      return response.data;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al crear transacción';
      toast.error(message);
      throw err;
    }
  };

  const updateTransaction = async (id: string, data: Partial<Transaction>) => {
    try {
      const response = await apiClient.transactions.update(id, data);
      await fetchTransactions();
      await fetchSummary();
      toast.success('Transacción actualizada exitosamente');
      return response.data;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al actualizar transacción';
      toast.error(message);
      throw err;
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await apiClient.transactions.delete(id);
      await fetchTransactions();
      await fetchSummary();
      toast.success('Transacción eliminada exitosamente');
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al eliminar transacción';
      toast.error(message);
      throw err;
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchSummary();
  }, [fetchTransactions, fetchSummary]);

  return {
    transactions,
    summary,
    isLoading,
    error,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
};