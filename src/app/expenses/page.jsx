'use client';

import { useState, useMemo } from 'react';
import DashboardNav from '@/components/DashboardNav';
import ExpenseFilters from '@/components/ExpenseFilters';
import ExpenseListWithFilters from '@/components/ExpenseListWithFilters';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatINR } from '@/utils/currency';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'Hotel in Paris', amount: 150, category: 'Accommodation', date: '2024-01-15', trip: 'Paris Adventure' },
    { id: 2, description: 'Flight ticket', amount: 450, category: 'Transport', date: '2024-01-10', trip: 'Paris Adventure' },
    { id: 3, description: 'Restaurant dinner', amount: 65, category: 'Food', date: '2024-01-16', trip: 'Paris Adventure' },
    { id: 4, description: 'Museum entrance', amount: 25, category: 'Activities', date: '2024-01-17', trip: 'Paris Adventure' },
    { id: 5, description: 'Coffee & breakfast', amount: 15, category: 'Food', date: '2024-01-18', trip: 'Paris Adventure' },
    { id: 6, description: 'Shopping', amount: 120, category: 'Shopping', date: '2024-01-19', trip: 'Paris Adventure' },
    { id: 7, description: 'Taxi', amount: 25, category: 'Transport', date: '2024-01-20', trip: 'Tokyo Experience' },
    { id: 8, description: 'Hotel in Tokyo', amount: 200, category: 'Accommodation', date: '2024-01-21', trip: 'Tokyo Experience' },
    { id: 9, description: 'Street food', amount: 12, category: 'Food', date: '2024-01-22', trip: 'Tokyo Experience' },
    { id: 10, description: 'Temple entrance', amount: 10, category: 'Activities', date: '2024-01-23', trip: 'Tokyo Experience' },
  ]);

  const [filters, setFilters] = useState({
    searchQuery: '',
    category: 'all',
    dateFrom: '',
    dateTo: '',
    amountMin: '',
    amountMax: '',
  });

  const [showForm, setShowForm] = useState(false);
  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: 'Activities',
    date: new Date().toISOString().split('T')[0],
    trip: '',
  });

  const categories = ['Accommodation', 'Transport', 'Food', 'Activities', 'Shopping', 'Other'];

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter(expense => {
        if (filters.searchQuery &&
          !expense.description.toLowerCase().includes(filters.searchQuery.toLowerCase())) return false;

        if (filters.category !== 'all' && expense.category !== filters.category) return false;
        if (filters.dateFrom && new Date(expense.date) < new Date(filters.dateFrom)) return false;
        if (filters.dateTo && new Date(expense.date) > new Date(filters.dateTo)) return false;
        if (filters.amountMin && expense.amount < parseFloat(filters.amountMin)) return false;
        if (filters.amountMax && expense.amount > parseFloat(filters.amountMax)) return false;

        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses, filters]);

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (newExpense.description && newExpense.amount) {
      setExpenses([
        {
          id: Date.now(),
          ...newExpense,
          amount: parseFloat(newExpense.amount),
        },
        ...expenses,
      ]);
      setShowForm(false);
      setNewExpense({
        description: '',
        amount: '',
        category: 'Activities',
        date: new Date().toISOString().split('T')[0],
        trip: '',
      });
    }
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const totalExpenses = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const averageExpense = filteredExpenses.length > 0 ? totalExpenses / filteredExpenses.length : 0;
  const highestExpense = filteredExpenses.length > 0 ? Math.max(...filteredExpenses.map(e => e.amount)) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Expenses</h1>
            <p className="text-gray-600 mt-1">Search, filter, and manage all your travel expenses</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white h-10 rounded-lg px-4"
          >
            <Plus className="w-5 h-5" />
            Add Expense
          </Button>
        </div>

        {/* Add Expense Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <input
                    type="text"
                    value={newExpense.description}
                    onChange={(e) => setNewExpense(p => ({ ...p, description: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹)</label>
                  <input
                    type="number"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense(p => ({ ...p, amount: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="bg-green-600 text-white">Add Expense</Button>
                <Button type="button" onClick={() => setShowForm(false)} className="bg-gray-300">
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Filters */}
        <ExpenseFilters filters={filters} onFilterChange={setFilters} />

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <SummaryCard title="Total Expenses" value={formatINR(totalExpenses)} count={filteredExpenses.length} />
          <SummaryCard title="Average per Expense" value={formatINR(averageExpense)} />
          <SummaryCard title="Highest Expense" value={formatINR(highestExpense)} />
        </div>

        <ExpenseListWithFilters expenses={filteredExpenses} onDelete={handleDeleteExpense} />
      </div>
    </div>
  );
}

/* Small helper */
function SummaryCard({ title, value, count }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 border">
      <p className="text-gray-600 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {count !== undefined && (
        <p className="text-gray-500 text-xs mt-1">{count} expenses shown</p>
      )}
    </div>
  );
}