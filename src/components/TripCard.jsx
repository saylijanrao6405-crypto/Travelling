'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Trash2, MapPin, Calendar, IndianRupee, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatINR } from '@/utils/currency'; // ✅ use global formatter

export default function TripCard({ trip, onDelete }) {
  const [showDelete, setShowDelete] = useState(false);

  const daysRemaining = Math.ceil(
    (new Date(trip.endDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  // ✅ Safe calculations (no NaN)
  const budgetUsed =
    trip.budget > 0 ? ((trip.spent / trip.budget) * 100).toFixed(1) : 0;

  const remaining = trip.budget - trip.spent;

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'bg-green-100 text-green-700';
      case 'planning':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-5 border border-gray-200">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="text-4xl">{trip.image}</div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getStatusColor(
            trip.status
          )}`}
        >
          {trip.status}
        </span>
      </div>

      {/* Trip Name */}
      <h3 className="text-lg font-bold text-gray-900 mb-2">{trip.name}</h3>

      {/* Destination */}
      <div className="flex items-center gap-2 text-gray-600 mb-3">
        <MapPin className="w-4 h-4 text-blue-600" />
        <span className="text-sm">{trip.destination}</span>
      </div>

      {/* Dates */}
      <div className="flex items-center gap-2 text-gray-600 mb-4">
        <Calendar className="w-4 h-4 text-blue-600" />
        <span className="text-sm">
          {formatDate(trip.startDate)} – {formatDate(trip.endDate)}
          {daysRemaining > 0 && trip.status !== 'completed' && (
            <span className="text-blue-600 font-semibold">
              {' '}
              • {daysRemaining} days left
            </span>
          )}
        </span>
      </div>

      {/* Budget Info */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-gray-700">
              Budget
            </span>
          </div>
          <span className="text-sm font-bold text-gray-900">
            {formatINR(trip.budget)}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition ${
              budgetUsed > 100
                ? 'bg-red-500'
                : budgetUsed > 80
                ? 'bg-yellow-500'
                : 'bg-green-500'
            }`}
            style={{ width: `${Math.min(budgetUsed, 100)}%` }}
          />
        </div>

        <div className="flex justify-between mt-2 text-xs text-gray-600">
          <span>Spent: {formatINR(trip.spent)}</span>
          <span>Remaining: {formatINR(remaining)}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-4 border-t border-gray-200">
        <Link
          href={`/trip-details/${trip.id}`}
          className="flex-1 flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-2 rounded-lg transition"
        >
          View Details
          <ChevronRight className="w-4 h-4" />
        </Link>

        <button
          onClick={() => setShowDelete(true)}
          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Delete Confirmation */}
      {showDelete && (
        <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
          <p className="text-sm text-red-700 mb-3">
            Are you sure? This action cannot be undone.
          </p>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                onDelete(trip.id);
                setShowDelete(false);
              }}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm py-1 rounded"
            >
              Delete
            </Button>
            <Button
              onClick={() => setShowDelete(false)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm py-1 rounded"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}