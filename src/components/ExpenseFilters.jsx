'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ExpenseFilters({ filters, onFilterChange }) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const categories = ['Accommodation', 'Transport', 'Food', 'Activities', 'Shopping', 'Other'];

  const handleSearchChange = (value) => {
    onFilterChange({
      ...filters,
      searchQuery: value,
    });
  };

  const handleCategoryChange = (value) => {
    onFilterChange({
      ...filters,
      category: value,
    });
  };

  const handleDateFromChange = (value) => {
    onFilterChange({
      ...filters,
      dateFrom: value,
    });
  };

  const handleDateToChange = (value) => {
    onFilterChange({
      ...filters,
      dateTo: value,
    });
  };

  const handleAmountMinChange = (value) => {
    onFilterChange({
      ...filters,
      amountMin: value,
    });
  };

  const handleAmountMaxChange = (value) => {
    onFilterChange({
      ...filters,
      amountMax: value,
    });
  };

  const handleResetFilters = () => {
    onFilterChange({
      searchQuery: '',
      category: 'all',
      dateFrom: '',
      dateTo: '',
      amountMin: '',
      amountMax: '',
    });
  };

  const hasActiveFilters = filters.searchQuery || filters.category !== 'all' || filters.dateFrom || filters.dateTo || filters.amountMin || filters.amountMax;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search expenses by description..."
            value={filters.searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Basic Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={filters.category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Toggle Advanced Filters */}
      <Button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-4 p-0 bg-transparent"
      >
        {showAdvanced ? '▼ Hide Advanced Filters' : '▶ Show Advanced Filters'}
      </Button>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="space-y-4 pt-4 border-t border-gray-200">
          {/* Date Range */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Date Range</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">From</label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => handleDateFromChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">To</label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => handleDateToChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Amount Range */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Amount Range ($)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Min Amount</label>
                <input
                  type="number"
                  value={filters.amountMin}
                  onChange={(e) => handleAmountMinChange(e.target.value)}
                  placeholder="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Max Amount</label>
                <input
                  type="number"
                  value={filters.amountMax}
                  onChange={(e) => handleAmountMaxChange(e.target.value)}
                  placeholder="1000"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reset Button */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Button
            onClick={handleResetFilters}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium p-0 bg-transparent"
          >
            <X className="w-4 h-4" />
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
}
