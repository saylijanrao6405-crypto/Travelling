'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#3b82f6', '#a855f7', '#f97316', '#22c55e', '#ec4899', '#6b7280'];

export default function BudgetAnalytics({ budgets, expenses }) {
  // Prepare data for bar chart
  const barChartData = Object.keys(budgets).map(category => ({
    category: category.substring(0, 8), // Shorten for display
    Budget: budgets[category],
    Spent: expenses[category],
  }));

  // Prepare data for pie chart
  const pieChartData = Object.keys(expenses)
    .filter(category => expenses[category] > 0)
    .map(category => ({
      name: category,
      value: expenses[category],
    }));

  const totalSpent = Object.values(expenses).reduce((sum, val) => sum + val, 0);

  return (
    <div className="space-y-8">
      {/* Bar Chart - Budget vs Spent */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Budget vs Spending by Category</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Budget" fill="#3b82f6" />
            <Bar dataKey="Spent" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart - Spending Distribution */}
      {pieChartData.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Spending Distribution</h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value.toFixed(0)}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="space-y-2">
              {pieChartData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-sm text-gray-700">
                    {item.name}: ${item.value.toFixed(2)} ({((item.value / totalSpent) * 100).toFixed(1)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
