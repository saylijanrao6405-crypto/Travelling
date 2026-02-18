'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import DashboardNav from '@/components/DashboardNav';
import { ArrowLeft, Plus, Trash2, MapPin, Calendar, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabaseClient';

export default function TripDetailsPage() {
  const params = useParams();
  const tripId = params.id;

  const [trip, setTrip] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: 'Activities',
    date: new Date().toISOString().split('T')[0],
  });

  const categories = ['Accommodation', 'Transport', 'Food', 'Activities', 'Shopping', 'Other'];

  useEffect(() => {
    fetchTrip();
    fetchExpenses();
  }, [tripId]);

  const fetchTrip = async () => {
    const { data } = await supabase
      .from('trips')
      .select('*')
      .eq('id', tripId)
      .single();

    if (data) setTrip(data);
  };

  const fetchExpenses = async () => {
    const { data } = await supabase
      .from('expenses')
      .select('*')
      .eq('trip_id', tripId)
      .order('date', { ascending: false });

    if (data) setExpenses(data);
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();

    if (!newExpense.description || !newExpense.amount) return;

    const { data, error } = await supabase
      .from('expenses')
      .insert([
        {
          trip_id: tripId,
          description: newExpense.description,
          amount: parseFloat(newExpense.amount),
          category: newExpense.category,
          date: newExpense.date,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      setExpenses(prev => [data, ...prev]);
      setNewExpense({
        description: '',
        amount: '',
        category: 'Activities',
        date: new Date().toISOString().split('T')[0],
      });
      setShowForm(false);
    }
  };

  const handleDeleteExpense = async (id) => {
    await supabase.from('expenses').delete().eq('id', id);
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  if (!trip) return <div className="p-10">Loading...</div>;

  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const remaining = trip.budget - totalSpent;
  const budgetPercentage = ((totalSpent / trip.budget) * 100).toFixed(1);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Accommodation: 'bg-blue-100 text-blue-700',
      Transport: 'bg-purple-100 text-purple-700',
      Food: 'bg-orange-100 text-orange-700',
      Activities: 'bg-green-100 text-green-700',
      Shopping: 'bg-pink-100 text-pink-700',
      Other: 'bg-gray-100 text-gray-700',
    };
    return colors[category] || colors['Other'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link
          href="/user-dashboard/trips"
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Trips
        </Link>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="text-5xl">✈️</div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{trip.name}</h1>
                <div className="flex items-center gap-2 text-gray-600 mt-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span>{trip.destination}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">Duration</span>
              </div>
              <p className="font-semibold text-gray-900">
                {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium">Budget</span>
              </div>
              <p className="font-semibold text-gray-900">
                ${Number(trip.budget).toFixed(2)}
              </p>
            </div>

            <div>
              <div className="text-sm font-medium text-gray-600 mb-2">
                Spent / Remaining
              </div>
              <p className="font-semibold text-gray-900">
                ${totalSpent.toFixed(2)} / ${remaining.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Budget Usage
              </span>
              <span className="text-sm font-bold text-gray-900">
                {budgetPercentage}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full ${
                  budgetPercentage > 100
                    ? 'bg-red-500'
                    : budgetPercentage > 80
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Trip Expenses
            </h2>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              <Plus className="w-5 h-5" />
              Add Expense
            </Button>
          </div>

          {showForm && (
            <form
              onSubmit={handleAddExpense}
              className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200"
            >
              {/* form same as before */}
            </form>
          )}

          {expenses.length > 0 ? (
            <div className="space-y-3">
              {expenses.map(expense => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${getCategoryColor(
                          expense.category
                        )}`}
                      >
                        {expense.category}
                      </span>
                      <h4 className="font-semibold text-gray-900">
                        {expense.description}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      {formatDate(expense.date)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-900">
                      ${Number(expense.amount).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleDeleteExpense(expense.id)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-600">
              <p>No expenses added yet. Start tracking your trip spending!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
