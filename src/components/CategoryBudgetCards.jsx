'use client';

import { AlertTriangle, Bell, BellOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CATEGORY_COLORS = {
  'Accommodation': { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-900', progress: 'bg-blue-500' },
  'Transport': { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-900', progress: 'bg-purple-500' },
  'Food': { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-900', progress: 'bg-orange-500' },
  'Activities': { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-900', progress: 'bg-green-500' },
  'Shopping': { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-900', progress: 'bg-pink-500' },
  'Other': { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-900', progress: 'bg-gray-500' },
};

export default function CategoryBudgetCards({
  categories,
  budgets,
  expenses,
  alerts,
  onToggleAlert,
}) {
  const getCategoryStatus = (budget, expense) => {
    const percentage = (expense / budget) * 100;
    if (percentage > 100) return 'over';
    if (percentage > 80) return 'warning';
    return 'safe';
  };

  return (
    <div className="space-y-4">
      {categories.map(category => {
        const budget = budgets[category];
        const expense = expenses[category];
        const percentage = Math.min((expense / budget) * 100, 100);
        const status = getCategoryStatus(budget, expense);
        const colors = CATEGORY_COLORS[category];
        const isOverBudget = expense > budget;

        return (
          <div
            key={category}
            className={`rounded-lg border-2 p-6 ${colors.bg} ${
              isOverBudget ? 'border-red-300' : colors.border
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className={`font-bold text-lg ${colors.text}`}>{category}</h3>
                <p className="text-sm text-gray-600">
                  ${expense.toFixed(2)} of ${budget.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {isOverBudget && (
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                )}
                <Button
                  onClick={() => onToggleAlert(category)}
                  size="sm"
                  variant="ghost"
                  className={`h-8 w-8 p-0 ${alerts[category] ? 'text-yellow-600' : 'text-gray-400'}`}
                >
                  {alerts[category] ? (
                    <Bell className="w-4 h-4" />
                  ) : (
                    <BellOff className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-2">
              <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    isOverBudget ? 'bg-red-500' : colors.progress
                  }`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>

            {/* Status Text */}
            <div className="flex items-center justify-between text-xs">
              <span className={`font-semibold ${
                status === 'over' ? 'text-red-600' : status === 'warning' ? 'text-orange-600' : 'text-green-600'
              }`}>
                {status === 'over'
                  ? `Over budget by $${(expense - budget).toFixed(2)}`
                  : status === 'warning'
                  ? `${percentage.toFixed(0)}% spent - Be careful!`
                  : `${percentage.toFixed(0)}% spent - You're on track`}
              </span>
              <span className="text-gray-500">
                ${(budget - expense).toFixed(2)} remaining
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
