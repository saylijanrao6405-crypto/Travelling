'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminExpensesPage() {
  const [expenses, setExpenses] = useState([])

  useEffect(() => {
    fetchExpenses()
  }, [])

  const fetchExpenses = async () => {
    const { data, error } = await supabase
      .from('expenses')
      .select(`
        id,
        amount,
        description,
        category,
        user_id,
        expense_date,
        created_at,
        trips:trip_id (
          name,
          destination
        )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.log(error)
    } else {
      setExpenses(data || [])
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-indigo-700">
        All User Expenses
      </h1>

      <div className="space-y-4">
        {expenses.map((exp) => (
          <div
            key={exp.id}
            className="p-4 bg-white dark:bg-slate-900 rounded-xl shadow border"
          >
            {/* AMOUNT */}
            <p className="text-lg font-semibold text-indigo-600">
              ₹{exp.amount}
            </p>

            {/* DESCRIPTION */}
            {exp.description && (
              <p className="font-medium text-gray-800 dark:text-white">
                {exp.description}
              </p>
            )}

            {/* CATEGORY */}
            {exp.category && (
              <p className="text-gray-500 text-sm">
                Category: {exp.category}
              </p>
            )}

            {/* TRIP NAME FROM JOIN */}
            {exp.trips && (
              <p className="text-gray-500 text-sm">
                Trip: {exp.trips.name} ({exp.trips.destination})
              </p>
            )}

            {/* DATE */}
            {exp.expense_date && (
              <p className="text-gray-400 text-xs">
                Date: {exp.expense_date}
              </p>
            )}

            {/* USER */}
            <p className="text-gray-400 text-xs mt-1">
              User ID: {exp.user_id}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}