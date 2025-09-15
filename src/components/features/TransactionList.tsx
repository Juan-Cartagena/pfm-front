'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Transaction } from '@/hooks/useTransactions';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  onEdit,
  onDelete,
  onAdd,
}) => {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar esta transacción?')) {
      setDeletingId(id);
      try {
        await onDelete(id);
      } finally {
        setDeletingId(null);
      }
    }
  };

  if (!transactions.length) {
    return (
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Transacciones Recientes
          </h3>
          <Button size="sm" onClick={onAdd}>
            <Plus className="h-4 w-4 mr-1" />
            Nueva Transacción
          </Button>
        </div>
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No hay transacciones registradas</p>
          <Button onClick={onAdd}>
            <Plus className="h-4 w-4 mr-1" />
            Agregar primera transacción
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Transacciones Recientes
        </h3>
        <Button size="sm" onClick={onAdd}>
          <Plus className="h-4 w-4 mr-1" />
          Nueva Transacción
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                Fecha
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                Descripción
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                Categoría
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">
                Tipo
              </th>
              <th className="text-right py-3 px-2 text-sm font-medium text-gray-700">
                Monto
              </th>
              <th className="text-center py-3 px-2 text-sm font-medium text-gray-700">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-2 text-sm text-gray-900">
                  {format(new Date(transaction.date), 'dd MMM yyyy', { locale: es })}
                </td>
                <td className="py-3 px-2 text-sm text-gray-900">
                  {transaction.description}
                </td>
                <td className="py-3 px-2 text-sm text-gray-600">
                  {transaction.category}
                </td>
                <td className="py-3 px-2">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      transaction.type === 'income'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {transaction.type === 'income' ? 'Ingreso' : 'Gasto'}
                  </span>
                </td>
                <td className="py-3 px-2 text-sm text-right font-medium">
                  <span
                    className={
                      transaction.type === 'income' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onEdit(transaction)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(transaction.id)}
                      disabled={deletingId === transaction.id}
                    >
                      {deletingId === transaction.id ? (
                        <div className="h-4 w-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4 text-red-600" />
                      )}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};