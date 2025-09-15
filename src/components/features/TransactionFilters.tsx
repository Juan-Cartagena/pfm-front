'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Filter, Download } from 'lucide-react';
import { TransactionFilters as Filters } from '@/lib/api-client';
import { format } from 'date-fns';

interface TransactionFiltersProps {
  onFilter: (filters: Filters) => void;
  onExport: (startDate: string, endDate: string) => void;
}

export const TransactionFilters: React.FC<TransactionFiltersProps> = ({
  onFilter,
  onExport,
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    startDate: '',
    endDate: '',
    type: undefined,
  });

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value || undefined,
    }));
  };

  const handleApplyFilters = () => {
    onFilter(filters);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      startDate: undefined,
      endDate: undefined,
      type: undefined,
    };
    setFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  const handleExport = () => {
    const startDate = filters.startDate || format(
      new Date(new Date().setMonth(new Date().getMonth() - 1)), 
      'yyyy-MM-dd'
    );
    const endDate = filters.endDate || format(new Date(), 'yyyy-MM-dd');
    onExport(startDate, endDate);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filtros
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleExport}
        >
          <Download className="h-4 w-4 mr-2" />
          Exportar CSV
        </Button>
      </div>

      {showFilters && (
        <div className="bg-gray-50 p-4 rounded-lg space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              type="date"
              name="startDate"
              label="Fecha inicial"
              value={filters.startDate || ''}
              onChange={handleFilterChange}
            />
            <Input
              type="date"
              name="endDate"
              label="Fecha final"
              value={filters.endDate || ''}
              onChange={handleFilterChange}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo
              </label>
              <select
                name="type"
                value={filters.type || ''}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Todos</option>
                <option value="income">Ingresos</option>
                <option value="expense">Gastos</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={handleApplyFilters}>
              Aplicar filtros
            </Button>
            <Button size="sm" variant="ghost" onClick={handleClearFilters}>
              Limpiar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};