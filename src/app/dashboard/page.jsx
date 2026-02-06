'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardNav from '@/components/DashboardNav';
import ExpenseList from '@/components/ExpenseList';
import BudgetOverview from '@/components/BudgetOverview';
import BudgetAlerts from '@/components/BudgetAlerts';
import { Plus, TrendingUp, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const [expenses] = useState([
    { id: 1, description: 'Hotel in Paris', amount: 150, category: 'Accommodation', date: '2024-01-15' },
    { id: 2, description: 'Flight ticket', amount: 450, category: 'Transport', date: '2024-01-10' },
    { id: 3, description: 'Restaurant dinner', amount: 65, category: 'Food', date: '2024-01-16' },
    { id: 4, description: 'Museum entrance', amount: 25, category: 'Activities', date: '2024-01-17' },
  ]);

  const budget = {
    Accommodation: 1000,
    Transport: 500,
    Food: 300,
    Activities: 200,
    Other: 500,
  };

  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  const totalBudget = Object.values(budget).reduce((s, b) => s + b, 0);
  const remaining = totalBudget - totalSpent;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Travel Budget Dashboard</h1>
            <p className="text-gray-600">Track and manage your travel expenses</p>
          </div>

          <Link href="/expenses">
            <Button className="bg-blue-600 text-white flex gap-2">
              <Plus className="w-4 h-4" />
              Add Expense
            </Button>
          </Link>
        </div>

        <BudgetOverview
          totalBudget={totalBudget}
          totalSpent={totalSpent}
          remaining={remaining}
        />

        <div className="grid md:grid-cols-2 gap-4 mt-8">
          <Link href="/budget" className="bg-blue-600 text-white p-4 rounded-lg flex gap-3">
            <Settings className="w-5 h-5" /> Manage Budgets
          </Link>

          <Link href="/reports" className="bg-purple-600 text-white p-4 rounded-lg flex gap-3">
            <TrendingUp className="w-5 h-5" /> View Reports
          </Link>
        </div>

        <div className="mt-8">
          <BudgetAlerts
            budgets={budget}
            expenses={{
              Accommodation: 150,
              Transport: 450,
              Food: 65,
              Activities: 25,
              Other: 0,
            }}
          />
        </div>

        <div className="mt-8">
          <ExpenseList expenses={expenses} />
        </div>
      </div>
    </div>
  );
}