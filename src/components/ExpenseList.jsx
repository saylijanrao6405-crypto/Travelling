'use client';

import { Trash2, Calendar, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';

// ✅ INR formatter
const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const CATEGORY_COLORS = {
  Accommodation: 'bg-blue-100 text-blue-800',
  Transport: 'bg-purple-100 text-purple-800',
  Food: 'bg-orange-100 text-orange-800',
  Activities: 'bg-green-100 text-green-800',
  Shopping: 'bg-pink-100 text-pink-800',
  Other: 'bg-gray-100 text-gray-800',
};

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <p className="text-gray-500 text-lg">
          No expenses yet. Add your first expense to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">
          Recent Expenses
        </h2>
      </div>

      <div className="divide-y divide-gray-200">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between"
          >
            {/* Left */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {expense.description}
                </h3>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    CATEGORY_COLORS[expense.category] ||
                    CATEGORY_COLORS.Other
                  }`}
                >
                  {expense.category}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                {new Date(expense.date).toLocaleDateString('en-IN', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
              <div className="text-right flex items-center gap-1">
                <IndianRupee className="w-4 h-4 text-green-600" />
                <p className="text-2xl font-bold text-gray-900">
                  {formatINR(expense.amount)}
                </p>
              </div>

              <Button
                onClick={() => onDelete(expense.id)}
                variant="ghost"
                size="sm"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}