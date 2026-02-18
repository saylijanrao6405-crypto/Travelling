'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    trips: 0,
    expenses: 0
  })

  useEffect(() => {
    const fetchStats = async () => {
      const { count: users } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })

      const { count: trips } = await supabase
        .from('trips')
        .select('*', { count: 'exact', head: true })

      const { data } = await supabase
        .from('expenses')
        .select('amount')

      const totalExpense =
        data?.reduce((sum, e) => sum + e.amount, 0) || 0

      setStats({
        users,
        trips,
        expenses: totalExpense
      })
    }

    fetchStats()
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-purple-700">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Total Users" value={stats.users} />
        <Card title="Total Trips" value={stats.trips} />
        <Card title="Total Expenses" value={`₹${stats.expenses}`} />
      </div>
    </div>
  )
}

function Card({ title, value }) {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  )
}
