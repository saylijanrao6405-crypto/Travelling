'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import DashboardNav from '@/components/DashboardNav';
import { formatINR } from '@/utils/currency';
import { supabase } from '@/lib/supabaseClient';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export default function ReportsPage() {
  const searchParams = useSearchParams();
  const tripId = searchParams.get('tripId');

  const [trip, setTrip] = useState(null);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchData();
  }, [tripId]);

  const fetchData = async () => {
    if (tripId) {
      const { data: tripData } = await supabase
        .from('trips')
        .select('*')
        .eq('id', tripId)
        .single();

      const { data: expenseData } = await supabase
        .from('expenses')
        .select('*')
        .eq('trip_id', tripId);

      setTrip(tripData);
      setExpenses(expenseData || []);
    } else {
      const { data: expenseData } = await supabase
        .from('expenses')
        .select('*');

      const { data: tripsData } = await supabase
        .from('trips')
        .select('*');

      const totalBudget = tripsData?.reduce(
        (sum, t) => sum + t.budget,
        0
      );

      setTrip({ name: 'All Trips', budget: totalBudget });
      setExpenses(expenseData || []);
    }
  };

  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const totalBudget = trip?.budget || 0;
  const remaining = totalBudget - totalSpent;

  const percentageSpent =
    totalBudget > 0
      ? ((totalSpent / totalBudget) * 100).toFixed(1)
      : 0;

  const categoryData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      if (!map[e.category]) map[e.category] = 0;
      map[e.category] += e.amount;
    });
    return map;
  }, [expenses]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 dark:bg-gradient-to-br dark:from-gray-900 dark:via-black dark:to-gray-900 transition-colors duration-300">
      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {trip?.name} Budget Report
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Visualize your spending performance
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card title="Total Budget" value={formatINR(totalBudget)} />
          <Card title="Total Spent" value={formatINR(totalSpent)} />
          <Card title="Budget Used" value={`${percentageSpent}%`} />
          <Card
            title={remaining < 0 ? 'Over Budget' : 'Remaining'}
            value={formatINR(Math.abs(remaining))}
            highlight={remaining < 0 ? 'red' : 'green'}
          />
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8 border border-purple-100 dark:border-gray-700 transition-colors">
          <h2 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-6">
            Budget Usage Overview
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Spent', value: totalSpent },
                    { name: 'Remaining', value: remaining > 0 ? remaining : 0 },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#FF6B6B" />
                  <Cell fill="#4D96FF" />
                </Pie>

                <Tooltip formatter={(value) => formatINR(value)} />
                <Legend />

                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-2xl font-bold fill-purple-600"
                >
                  {percentageSpent}%
                </text>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8 border border-purple-100 dark:border-gray-700 transition-colors">
          <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-3">
            Budget Usage Progress
          </p>

          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div
              className="h-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
              style={{ width: `${Math.min(percentageSpent, 100)}%` }}
            />
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
            {percentageSpent}% of your budget used
          </p>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-purple-100 dark:border-gray-700 transition-colors">
          <h2 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-4">
            Category Breakdown
          </h2>

          {Object.keys(categoryData).length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              No expense data available yet.
            </p>
          ) : (
            <div className="space-y-4">
              {Object.entries(categoryData)
                .sort((a, b) => b[1] - a[1])
                .map(([category, amount]) => (
                  <div
                    key={category}
                    className="flex justify-between items-center border-b dark:border-gray-700 pb-2"
                  >
                    <p className="font-medium text-gray-800 dark:text-gray-200">
                      {category}
                    </p>
                    <p className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {formatINR(amount)}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

function Card({ title, value, highlight }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-purple-100 dark:border-gray-700 transition-colors">
      <p className="text-sm font-medium text-purple-600 dark:text-purple-400">
        {title}
      </p>
      <p
        className={`text-2xl font-bold mt-2 ${
          highlight === 'red'
            ? 'text-red-600'
            : highlight === 'green'
            ? 'text-green-600'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
        }`}
      >
        {value}
      </p>
    </div>
  );
}
