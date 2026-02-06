'use client';

import DashboardNav from '@/components/DashboardNav';
import BudgetAnalytics from '@/components/BudgetAnalytics';
import { formatINR } from '@/utils/currency';

export default function ReportsPage() {
  // Sample data
  const budgets = {
    Accommodation: 1000,
    Transport: 500,
    Food: 300,
    Activities: 200,
    Shopping: 150,
    Other: 500,
  };

  const expenses = {
    Accommodation: 450,
    Transport: 380,
    Food: 120,
    Activities: 75,
    Shopping: 0,
    Other: 35,
  };

  const totalBudget = Object.values(budgets).reduce((sum, b) => sum + b, 0);
  const totalExpenses = Object.values(expenses).reduce((sum, e) => sum + e, 0);
  const percentageSpent = ((totalExpenses / totalBudget) * 100).toFixed(1);
  const remaining = totalBudget - totalExpenses;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Budget Reports & Analytics
          </h1>
          <p className="text-gray-600">
            Visualize your spending patterns and budget performance
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-medium">Total Budget</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {formatINR(totalBudget)}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-medium">Total Spent</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {formatINR(totalExpenses)}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-medium">Budget Used</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {percentageSpent}%
            </p>
          </div>

          <div
            className={`rounded-xl shadow-lg p-6 ${
              remaining < 0 ? 'bg-red-50' : 'bg-green-50'
            }`}
          >
            <p
              className={`text-sm font-medium ${
                remaining < 0 ? 'text-red-600' : 'text-green-600'
              }`}
            >
              {remaining < 0 ? 'Over Budget' : 'Remaining'}
            </p>
            <p
              className={`text-2xl font-bold mt-2 ${
                remaining < 0 ? 'text-red-600' : 'text-green-600'
              }`}
            >
              {formatINR(Math.abs(remaining))}
            </p>
          </div>
        </div>

        {/* Charts */}
        <BudgetAnalytics budgets={budgets} expenses={expenses} />

        {/* Spending Insights */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Spending Insights
          </h2>

          <div className="space-y-3">
            {Object.keys(budgets)
              .sort((a, b) => expenses[b] - expenses[a])
              .map((category, index) => {
                const spent = expenses[category];
                const budget = budgets[category];
                const percentage = ((spent / budget) * 100).toFixed(1);
                const isOverBudget = spent > budget;

                return (
                  <div
                    key={category}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div>
                      <p className="font-medium text-gray-900">
                        {index + 1}. {category}
                      </p>
                      <p className="text-xs text-gray-600">
                        {formatINR(spent)} spent of {formatINR(budget)} budget
                      </p>
                    </div>

                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          isOverBudget ? 'text-red-600' : 'text-gray-900'
                        }`}
                      >
                        {percentage}%
                      </p>
                      {isOverBudget && (
                        <p className="text-xs text-red-600">
                          Over by {formatINR(spent - budget)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}