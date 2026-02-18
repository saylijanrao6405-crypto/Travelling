'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminSettings() {

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  // ✅ YE FUNCTION PASTE KARO (OLD DELETE)
  const promote = async () => {

    if (!email.trim()) {
      alert('Enter email')
      return
    }

    setLoading(true)

    const cleanEmail = email.trim().toLowerCase()

    const { error } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .ilike('email', cleanEmail)

    if (error) {
      console.error(error)
      alert('Update failed')
    } else {
      alert('User promoted to admin ✅')
      setEmail('')
    }

    setLoading(false)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-purple-700">
        Settings
      </h1>

      <input
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        placeholder="User Email"
        className="border p-2 rounded mr-2"
      />

      <button
        onClick={promote}
        disabled={loading}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        {loading ? 'Updating...' : 'Make Admin'}
      </button>

    </div>
  )
}