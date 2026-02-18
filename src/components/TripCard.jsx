'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function TripCard({ trip, formatINR, onDelete }) {
  const router = useRouter();

  const handleAddExpense = () => {
    router.push(`/user-dashboard/expenses?tripId=${trip.id}`);
  };

  const handleViewReport = () => {
    router.push(`/user-dashboard/reports?tripId=${trip.id}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-6 border border-purple-100 hover:shadow-lg transition">

      {/* Trip Info */}
      <div>
        <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {trip.name}
        </h3>
        <p className="text-gray-600">{trip.destination}</p>
        <p className="text-sm text-gray-500">
          {trip.start_date} → {trip.end_date}
        </p>
      </div>

      {/* Budget Info */}
      <div className="flex justify-between text-sm">
        <span className="text-gray-700">
          Budget: <span className="font-semibold">{formatINR(trip.budget)}</span>
        </span>

        <span className="font-semibold text-red-600">
          Spent: {formatINR(trip.spent)}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-wrap">

        <Button
          size="sm"
          onClick={handleAddExpense}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90"
        >
          + Add Expense
        </Button>

        <Button
          size="sm"
          variant="outline"
          onClick={handleViewReport}
          className="border-purple-400 text-purple-600 hover:bg-purple-50"
        >
          View Report
        </Button>

        <Button
          size="sm"
          variant="outline"
          onClick={() => onDelete(trip.id)}
          className="border-red-300 text-red-600 hover:bg-red-50"
        >
          Delete Trip
        </Button>

      </div>
    </div>
  );
}
