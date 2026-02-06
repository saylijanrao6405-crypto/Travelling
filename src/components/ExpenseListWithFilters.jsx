'use client';

import { Trash2 } from 'lucide-react';
import { formatINR } from '@/utils/currency';

export default function ExpenseListWithFilters({ expenses, onDelete }) {
  const getCategoryColor = (category) => {
    const colors = {
      Accommodation: 'bg-blue-100 text-blue-700',
      Transport: 'bg-purple-100 text-purple-700',
      Food: 'bg-orange-100 text-orange-700',
      Activities: 'bg-green-100 text-green-700',
      Shopping: 'bg-pink-100 text-pink-700',
      Other: 'bg-gray-100 text-gray-700',
    };
    return colors[category] || colors.Other;
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  if (!expenses || expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center border">
        No expenses found.
      </div>
    );
  }

  const groupedByDate = expenses.reduce((acc, e) => {
    acc[e.date] = acc[e.date] || [];
    acc[e.date].push(e);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedByDate).sort(
    (a, b) => new Date(b) - new Date(a)
  );

  return (
    <div className="bg-white rounded-lg shadow-md border">
      {sortedDates.map((date) => (
        <div key={date}>
          <div className="px-6 py-3 bg-gray-50 font-semibold">
            {formatDate(date)}
          </div>

          {groupedByDate[date].map((expense) => (
            <div
              key={expense.id}
              className="px-6 py-4 flex justify-between items-center hover:bg-blue-50"
            >
              <div>
                <span
                  className={`text-xs px-2 py-1 rounded ${getCategoryColor(
                    expense.category
                  )}`}
                >
                  {expense.category}
                </span>
                <p className="font-semibold">{expense.description}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-bold">
                  {formatINR(expense.amount)}
                </span>
                <button onClick={() => onDelete(expense.id)}>
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}