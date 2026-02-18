'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminTripsPage() {
  const [trips, setTrips] = useState([])

  useEffect(() => {
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    const { data, error } = await supabase
      .from('trips')
      // ✅ only real columns from your table
      .select(`
        id,
        user_id,
        name,
        destination,
        start_date,
        end_date,
        budget,
        created_at
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.log(error)
    } else {
      setTrips(data || [])
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-indigo-700">
        All User Trips
      </h1>

      <div className="space-y-4">
        {trips.map((trip) => (
          <div
            key={trip.id}
            className="p-4 bg-white dark:bg-slate-900 rounded-xl shadow border"
          >
            {/* ✅ TRIP NAME */}
            <p className="font-semibold text-lg text-gray-800 dark:text-white">
              {trip.name}
            </p>

            {/* DESTINATION */}
            <p className="text-gray-500 text-sm">
              📍 {trip.destination}
            </p>

            {/* USER */}
            <p className="text-gray-400 text-xs mt-1">
              User ID: {trip.user_id}
            </p>

            {/* DATES */}
            <p className="text-gray-400 text-xs">
              {trip.start_date} → {trip.end_date}
            </p>

            {/* BUDGET */}
            <p className="text-indigo-600 text-sm font-medium mt-1">
              Budget: ₹{trip.budget}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}