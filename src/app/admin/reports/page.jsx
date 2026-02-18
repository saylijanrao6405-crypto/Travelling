'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminReports() {
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('expenses')
        .select('amount')

      const sum =
        data?.reduce((s, e) => s + e.amount, 0) || 0

      setTotal(sum)
    }

    fetch()
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-purple-700">
        Reports
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">
        Total Revenue: ₹{total}
      </div>
    </div>
  )
}
