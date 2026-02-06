'use client';

import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';

export default function BudgetAlerts({ budgets, expenses }) {
  const alerts = [];

  // Generate alerts based on budget status
  Object.keys(budgets).forEach(category => {
    const budget = budgets[category];
    const expense = expenses[category];
    const percentage = (expense / budget) * 100;

    if (expense > budget) {
      alerts.push({
        type: 'critical',
        category,
        message: `You have exceeded your ${category} budget by $${(expense - budget).toFixed(2)}`,
        icon: AlertTriangle,
      });
    } else if (percentage > 80) {
      alerts.push({
        type: 'warning',
        category,
        message: `You have used ${percentage.toFixed(0)}% of your ${category} budget`,
        icon: AlertCircle,
      });
    } else if (percentage > 0) {
      alerts.push({
        type: 'info',
        category,
        message: `${category} budget: ${percentage.toFixed(0)}% used`,
        icon: CheckCircle,
      });
    }
  });

  if (alerts.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm font-medium text-green-900">You're within budget on all categories!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts
        .sort((a, b) => {
          const order = { critical: 0, warning: 1, info: 2 };
          return order[a.type] - order[b.type];
        })
        .map((alert, idx) => {
          const bgColor = {
            critical: 'bg-red-50 border-red-200',
            warning: 'bg-yellow-50 border-yellow-200',
            info: 'bg-blue-50 border-blue-200',
          };

          const textColor = {
            critical: 'text-red-900',
            warning: 'text-yellow-900',
            info: 'text-blue-900',
          };

          const Icon = alert.icon;
          const iconColor = {
            critical: 'text-red-600',
            warning: 'text-yellow-600',
            info: 'text-blue-600',
          };

          return (
            <div key={idx} className={`border rounded-lg p-3 flex items-start gap-3 ${bgColor[alert.type]}`}>
              <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColor[alert.type]}`} />
              <p className={`text-sm font-medium ${textColor[alert.type]}`}>{alert.message}</p>
            </div>
          );
        })}
    </div>
  );
}
