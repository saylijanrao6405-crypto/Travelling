'use client';

import { useState } from 'react';
import DashboardNav from '@/components/DashboardNav';
import BudgetForm from '@/components/BudgetForm';
import CategoryBudgetCards from '@/components/CategoryBudgetCards';
import { AlertCircle } from 'lucide-react';

const CATEGORIES = ['Accommodation', 'Transport', 'Food', 'Activities', 'Shopping', 'Other'];

export default function BudgetPage() {
  const [budgets, setBudgets] = useState({
    'Accommodation': 1000,
    'Transport': 500,
    'Food': 300,
    'Activities': 200,
    'Shopping': 150,
    'Other': 500,
  });

  const [expenses, setExpenses] = useState({
    'Accommodation': 150,
    'Transport': 450,
    'Food': 65,
    'Activities': 25,
    'Shopping': 0,
    'Other': 0,
  });

  const [alerts, setAlerts] = useState({
    'Accommodation': false,
    'Transport': false,
    'Food': false,
    'Activities': false,
    'Shopping': false,
    'Other': false,
  });

  const handleUpdateBudget = (category, amount) => {
    setBudgets(prev => ({
      ...prev,
      [category]: parseFloat(amount),
    }));
  };

  const handleUpdateAlert = (category) => {
    setAlerts(prev => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const totalBudget = Object.values(budgets).reduce((sum, b) => sum + b, 0);
  const totalExpenses = Object.values(expenses).reduce((sum, e) => sum + e, 0);
  const overspentCategories = Object.keys(budgets).filter(
    cat => expenses[cat] > budgets[cat]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Budget Management</h1>
          <p className="text-gray-600">Set and manage budgets for each expense category</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-medium">Total Budget</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">${totalBudget.toFixed(2)}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
            <p className="text-gray-600 text-sm font-medium">Total Spent</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">${totalExpenses.toFixed(2)}</p>
            <p className="text-xs text-orange-600 mt-1">
              {((totalExpenses / totalBudget) * 100).toFixed(1)}% of budget
            </p>
          </div>

          <div className={`rounded-xl shadow-lg p-6 border-l-4 ${
            totalExpenses > totalBudget ? 'bg-red-50 border-red-500' : 'bg-white border-green-500'
          }`}>
            <p className={`text-sm font-medium ${totalExpenses > totalBudget ? 'text-red-600' : 'text-gray-600'}`}>
              {totalExpenses > totalBudget ? 'Over Budget' : 'Remaining'}
            </p>
            <p className={`text-3xl font-bold mt-2 ${totalExpenses > totalBudget ? 'text-red-600' : 'text-gray-900'}`}>
              ${Math.abs(totalBudget - totalExpenses).toFixed(2)}
            </p>
          </div>
        </div>

        {/* Overspent Alert */}
        {overspentCategories.length > 0 && (
          <div className="mb-8 flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-900">Budget Alert</p>
              <p className="text-sm text-red-800 mt-1">
                You have exceeded your budget in: {overspentCategories.join(', ')}
              </p>
            </div>
          </div>
        )}

        {/* Budget Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Budget Form */}
          <div className="lg:col-span-1">
            <BudgetForm
              categories={CATEGORIES}
              budgets={budgets}
              onUpdateBudget={handleUpdateBudget}
            />
          </div>

          {/* Category Budget Cards */}
          <div className="lg:col-span-2">
            <CategoryBudgetCards
              categories={CATEGORIES}
              budgets={budgets}
              expenses={expenses}
              alerts={alerts}
              onToggleAlert={handleUpdateAlert}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
