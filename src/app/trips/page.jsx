'use client';

import { useState } from 'react';
import DashboardNav from '@/components/DashboardNav';
import TripForm from '@/components/TripForm';
import TripCard from '@/components/TripCard';
import { Plus, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

// ✅ INR formatter
const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function TripsPage() {
  const [trips, setTrips] = useState([
    {
      id: 1,
      name: 'Paris Adventure',
      destination: 'Paris, France',
      startDate: '2024-03-01',
      endDate: '2024-03-15',
      budget: 3000,
      spent: 1650,
      status: 'upcoming',
      image: '🗼',
    },
    {
      id: 2,
      name: 'Tokyo Experience',
      destination: 'Tokyo, Japan',
      startDate: '2024-04-10',
      endDate: '2024-04-25',
      budget: 4000,
      spent: 0,
      status: 'planning',
      image: '🗾',
    },
    {
      id: 3,
      name: 'New York City',
      destination: 'New York, USA',
      startDate: '2023-12-01',
      endDate: '2023-12-10',
      budget: 2500,
      spent: 2350,
      status: 'completed',
      image: '🗽',
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const handleAddTrip = (newTrip) => {
    setTrips([{ ...newTrip, id: Date.now(), spent: 0, status: 'planning' }, ...trips]);
    setShowForm(false);
  };

  const handleDeleteTrip = (id) => {
    setTrips(trips.filter(t => t.id !== id));
  };

  const handleUpdateTrip = (id, updatedTrip) => {
    setTrips(trips.map(t => t.id === id ? updatedTrip : t));
  };

  const upcomingTrips = trips.filter(t => t.status === 'upcoming' || t.status === 'planning');
  const completedTrips = trips.filter(t => t.status === 'completed');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Trips</h1>
            <p className="text-gray-600 mt-1">Plan and manage your travel adventures</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white h-10 rounded-lg px-4"
          >
            <Plus className="w-5 h-5" />
            New Trip
          </Button>
        </div>

        {showForm && (
          <div className="mb-8">
            <TripForm onAddTrip={handleAddTrip} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {upcomingTrips.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Upcoming Trips</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingTrips.map(trip => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  formatINR={formatINR}   // ✅ pass formatter
                  onDelete={handleDeleteTrip}
                  onUpdate={handleUpdateTrip}
                />
              ))}
            </div>
          </div>
        )}

        {completedTrips.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Past Trips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedTrips.map(trip => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  formatINR={formatINR}   // ✅ pass formatter
                  onDelete={handleDeleteTrip}
                  onUpdate={handleUpdateTrip}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}