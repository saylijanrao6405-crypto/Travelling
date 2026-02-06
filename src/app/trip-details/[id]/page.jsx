'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import DashboardNav from '@/components/DashboardNav';
import { ArrowLeft, Plus, Trash2, MapPin, Calendar, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TripDetailsPage() {
  const params = useParams();
  const tripId = params.id;

  // Sample trip data - in a real app, this would come from a database
  const [trip, setTrip] = useState({
    id: tripId,
    name: 'Paris Adventure',
    destination: 'Paris, France',
    startDate: '2024-03-01',
    endDate: '2024-03-15',
    budget: 3000,
    spent: 1650,
    image: '🗼',
    expenses: [
      { id: 1, description: 'Hotel Booking', amount: 800, category: 'Accommodation', date: '2024-03-01' },
      { id: 2, description: 'Flight Ticket', amount: 450, category: 'Transport', date: '2024-02-15' },
      { id: 3, description: 'Eiffel Tower Tickets', amount: 100, category: 'Activities', date: '2024-03-02' },
      { id: 4, description: 'Restaurant Dinner', amount: 150, category: 'Food', date: '2024-03-03' },
      { id: 5, description: 'Museum Pass', amount: 100, category: 'Activities', date: '2024-03-05' },
      { id: 6, description: 'Cafe & Meals', amount: 50, category: 'Food', date: '2024-03-06' },
    ],
  });

  const [showForm, setShowForm] = useState(false);
  const [newExpense, setNewExpense] = useState({ description: '', amount: '', category: 'Activities', date: new Date().toISOString().split('T')[0] });

  const categories = ['Accommodation', 'Transport', 'Food', 'Activities', 'Shopping', 'Other'];

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (newExpense.description && newExpense.amount) {
      const expense = {
        id: Date.now(),
        ...newExpense,
        amount: parseFloat(newExpense.amount),
      };
      setTrip(prev => ({
        ...prev,
        expenses: [expense, ...prev.expenses],
        spent: prev.spent + expense.amount,
      }));
      setNewExpense({ description: '', amount: '', category: 'Activities', date: new Date().toISOString().split('T')[0] });
      setShowForm(false);
    }
  };

  const handleDeleteExpense = (id) => {
    const expense = trip.expenses.find(e => e.id === id);
    setTrip(prev => ({
      ...prev,
      expenses: prev.expenses.filter(e => e.id !== id),
      spent: prev.spent - expense.amount,
    }));
  };

  const budgetPercentage = ((trip.spent / trip.budget) * 100).toFixed(1);
  const remaining = trip.budget - trip.spent;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Accommodation': 'bg-blue-100 text-blue-700',
      'Transport': 'bg-purple-100 text-purple-700',
      'Food': 'bg-orange-100 text-orange-700',
      'Activities': 'bg-green-100 text-green-700',
      'Shopping': 'bg-pink-100 text-pink-700',
      'Other': 'bg-gray-100 text-gray-700',
    };
    return colors[category] || colors['Other'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/trips" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6">
          <ArrowLeft className="w-5 h-5" />
          Back to Trips
        </Link>

        {/* Trip Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{trip.image}</div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{trip.name}</h1>
                <div className="flex items-center gap-2 text-gray-600 mt-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span>{trip.destination}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trip Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">Duration</span>
              </div>
              <p className="font-semibold text-gray-900">{formatDate(trip.startDate)} - {formatDate(trip.endDate)}</p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium">Budget</span>
              </div>
              <p className="font-semibold text-gray-900">${trip.budget.toFixed(2)}</p>
            </div>

            <div>
              <div className="text-sm font-medium text-gray-600 mb-2">Spent / Remaining</div>
              <p className="font-semibold text-gray-900">${trip.spent.toFixed(2)} / ${remaining.toFixed(2)}</p>
            </div>
          </div>

          {/* Budget Progress */}
          <div className="mt-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Budget Usage</span>
              <span className="text-sm font-bold text-gray-900">{budgetPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition ${
                  budgetPercentage > 100 ? 'bg-red-500' : budgetPercentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Expenses Section */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Trip Expenses</h2>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              <Plus className="w-5 h-5" />
              Add Expense
            </Button>
          </div>

          {/* Add Expense Form */}
          {showForm && (
            <form onSubmit={handleAddExpense} className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <input
                    type="text"
                    value={newExpense.description}
                    onChange={(e) => setNewExpense(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="e.g., Hotel booking"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amount ($)</label>
                  <input
                    type="number"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense(prev => ({ ...prev, amount: e.target.value }))}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={newExpense.category}
                    onChange={(e) => setNewExpense(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={newExpense.date}
                    onChange={(e) => setNewExpense(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
                  Add Expense
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {/* Expenses List */}
          {trip.expenses.length > 0 ? (
            <div className="space-y-3">
              {trip.expenses.map(expense => (
                <div key={expense.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getCategoryColor(expense.category)}`}>
                        {expense.category}
                      </span>
                      <h4 className="font-semibold text-gray-900">{expense.description}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{formatDate(expense.date)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-900">${expense.amount.toFixed(2)}</span>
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
