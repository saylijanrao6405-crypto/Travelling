'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import DashboardNav from '@/components/DashboardNav';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatINR } from '@/utils/currency';
import { supabase } from '@/lib/supabaseClient';

export default function ExpensesPage() {
  const searchParams = useSearchParams();
  const tripId = searchParams.get('tripId');

  const [expenses, setExpenses] = useState([]);
  const [tripName, setTripName] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState(null);

  // ✅ NEW: categories state
  const [categories, setCategories] = useState([]);

  const [filters, setFilters] = useState({
    searchQuery: '',
    category: 'all',
  });

  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: '',   // 🔥 no default
    date: new Date().toISOString().split('T')[0],
  });

  // 🔹 Get Logged User
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user);
    };
    getUser();
  }, []);

  // 🔹 Fetch Categories (🔥 NEW)
  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      if (data) setCategories(data);
    };

    fetchCategories();
  }, []);

  // 🔹 Fetch Trip Name
  useEffect(() => {
    if (!tripId) return;

    const fetchTrip = async () => {
      const { data } = await supabase
        .from('trips')
        .select('name')
        .eq('id', tripId)
        .single();

      if (data) setTripName(data.name);
    };

    fetchTrip();
  }, [tripId]);

  // 🔹 Fetch Expenses
  useEffect(() => {
    fetchExpenses();
  }, [tripId]);

  const fetchExpenses = async () => {
    let query = supabase
      .from('expenses')
      .select('*')
      .order('expense_date', { ascending: false });

    if (tripId) query = query.eq('trip_id', tripId);

    const { data } = await query;
    if (data) setExpenses(data);
  };

  // 🔹 Add Expense
  const handleAddExpense = async (e) => {
    e.preventDefault();

    if (
      !newExpense.description ||
      !newExpense.amount ||
      !newExpense.category ||
      !user
    )
      return;

    await supabase.from('expenses').insert([
      {
        user_id: user.id,
        trip_id: tripId || null,
        description: newExpense.description,
        amount: parseFloat(newExpense.amount),
        category: newExpense.category,
        expense_date: newExpense.date,
      },
    ]);

    setShowForm(false);
    setNewExpense({
      description: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0],
    });

    fetchExpenses();
  };

  // 🔹 Delete Expense
  const handleDeleteExpense = async (id) => {
    await supabase.from('expenses').delete().eq('id', id);
    fetchExpenses();
  };

  // 🔹 Filtering
  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      if (
        filters.searchQuery &&
        !expense.description
          ?.toLowerCase()
          .includes(filters.searchQuery.toLowerCase())
      )
        return false;

      if (filters.category !== 'all' && expense.category !== filters.category)
        return false;

      return true;
    });
  }, [expenses, filters]);

  const totalExpenses = filteredExpenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 dark:from-gray-900 dark:via-black dark:to-gray-900">

      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {tripId ? `Expenses for ${tripName}` : 'All Expenses'}
            </h1>
            <p className="text-gray-600 mt-1">
              Manage and track your travel expenses
            </p>
          </div>

          <Button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          >
            <Plus className="w-5 h-5" />
            Add Expense
          </Button>
        </div>

        {/* 🔥 Add Expense Form */}
        {showForm && (
          <form
            onSubmit={handleAddExpense}
            className="mb-8 bg-white rounded-xl shadow-md p-6 border border-purple-100 space-y-4"
          >
            <input
              type="text"
              placeholder="Description"
              value={newExpense.description}
              onChange={(e) =>
                setNewExpense({ ...newExpense, description: e.target.value })
              }
              className="w-full border rounded-md p-2"
              required
            />

            <input
              type="number"
              placeholder="Amount"
              value={newExpense.amount}
              onChange={(e) =>
                setNewExpense({ ...newExpense, amount: e.target.value })
              }
              className="w-full border rounded-md p-2"
              required
            />

            {/* ✅ DYNAMIC CATEGORY DROPDOWN */}
            <select
              value={newExpense.category}
              onChange={(e) =>
                setNewExpense({ ...newExpense, category: e.target.value })
              }
              className="w-full border rounded-md p-2"
              required
            >
              <option value="">Select Category</option>

              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={newExpense.date}
              onChange={(e) =>
                setNewExpense({ ...newExpense, date: e.target.value })
              }
              className="w-full border rounded-md p-2"
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md"
              >
                Save Expense
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Total */}
        <div className="mb-6 bg-white rounded-xl shadow-md p-5 border border-purple-100">
          <p className="text-purple-600 text-sm font-medium">
            Total Expenses
          </p>
          <p className="text-2xl font-bold">
            {formatINR(totalExpenses)}
          </p>
        </div>

        {/* Expense List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {filteredExpenses.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No expenses found
            </div>
          ) : (
            filteredExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex justify-between items-center p-4 border-b hover:bg-purple-50"
              >
                <div>
                  <p className="font-semibold">{expense.description}</p>
                  <p className="text-sm text-gray-500">
                    {expense.category} •{' '}
                    {new Date(expense.expense_date).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-bold text-purple-600">
                    {formatINR(expense.amount)}
                  </span>

                  <button
                    onClick={() => handleDeleteExpense(expense.id)}
                    className="text-red-500 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
