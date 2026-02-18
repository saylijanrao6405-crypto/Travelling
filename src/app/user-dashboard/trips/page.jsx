'use client';

import { useState, useEffect } from 'react';
import DashboardNav from '@/components/DashboardNav';
import TripForm from '@/components/TripForm';
import TripCard from '@/components/TripCard';
import { Plus, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabaseClient';

const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    setLoading(true);

    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .eq('user_id', userData.user.id)
      .order('created_at', { ascending: false });

    if (!error) setTrips(data);
    setLoading(false);
  };

  const handleAddTrip = async (newTrip) => {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) return;

    await supabase.from('trips').insert([
      {
        user_id: userData.user.id,
        name: newTrip.name,
        destination: newTrip.destination,
        start_date: newTrip.startDate,
        end_date: newTrip.endDate,
        budget: newTrip.budget,
        spent: 0,
        status: 'planning',
      },
    ]);

    fetchTrips();
    setShowForm(false);
  };

  const handleDeleteTrip = async (id) => {
    await supabase.from('trips').delete().eq('id', id);
    fetchTrips();
  };

  const handleUpdateTrip = async (id, updatedTrip) => {
    await supabase
      .from('trips')
      .update({
        name: updatedTrip.name,
        destination: updatedTrip.destination,
        start_date: updatedTrip.startDate,
        end_date: updatedTrip.endDate,
        budget: updatedTrip.budget,
        status: updatedTrip.status,
      })
      .eq('id', id);

    fetchTrips();
  };

  const upcomingTrips = trips.filter(
    (t) => t.status === 'upcoming' || t.status === 'planning'
  );

  const completedTrips = trips.filter(
    (t) => t.status === 'completed'
  );

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br from-slate-50 to-slate-100
        dark:bg-gradient-to-br dark:from-slate-950 dark:to-black
        text-gray-900 dark:text-gray-100
        transition-colors duration-300
      "
    >
      <DashboardNav />

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              My Trips
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Plan and manage your travel adventures
            </p>
          </div>

          <Button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white h-10 rounded-lg px-4 transition"
          >
            <Plus className="w-5 h-5" />
            New Trip
          </Button>
        </div>

        {/* Trip Form */}
        {showForm && (
          <div className="mb-8">
            <TripForm
              onAddTrip={handleAddTrip}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500 dark:text-gray-400 mt-20">
            Loading trips...
          </p>
        )}

        {/* Upcoming Trips */}
        {!loading && upcomingTrips.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold">
                Upcoming Trips
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  formatINR={formatINR}
                  onDelete={handleDeleteTrip}
                  onUpdate={handleUpdateTrip}
                />
              ))}
            </div>
          </div>
        )}

        {/* Completed Trips */}
        {!loading && completedTrips.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Past Trips
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  formatINR={formatINR}
                  onDelete={handleDeleteTrip}
                  onUpdate={handleUpdateTrip}
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && trips.length === 0 && !showForm && (
          <p className="text-center text-gray-500 dark:text-gray-400 mt-20">
            No trips yet. Click{' '}
            <span className="font-semibold text-blue-600">
              New Trip
            </span>{' '}
            to add one ✈️
          </p>
        )}
      </div>
    </div>
  );
}
