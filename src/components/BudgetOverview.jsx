import { TrendingUp, ArrowDown, Wallet } from 'lucide-react';
import { formatINR } from '@/utils/currency';

export default function BudgetOverview({ totalBudget = 0, totalSpent = 0, remaining = 0 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      
      {/* Total Budget */}
      <div className="bg-white rounded-lg shadow-md p-5 border border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-full">
            <Wallet className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-gray-600 text-sm">Total Budget</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatINR(totalBudget)}
            </p>
          </div>
        </div>
      </div>

      {/* Total Spent */}
      <div className="bg-white rounded-lg shadow-md p-5 border border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-orange-100 p-3 rounded-full">
            <TrendingUp className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-gray-600 text-sm">Total Spent</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatINR(totalSpent)}
            </p>
          </div>
        </div>
      </div>

      {/* Remaining */}
      <div className="bg-white rounded-lg shadow-md p-5 border border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-green-100 p-3 rounded-full">
            <ArrowDown className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-gray-600 text-sm">Remaining</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatINR(remaining)}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}