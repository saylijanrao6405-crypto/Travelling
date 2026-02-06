'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminUsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('email, role, created_at')
        .order('created_at', { ascending: false })

      if (!error) {
        setUsers(data)
      }

      setLoading(false)
    }

    fetchUsers()
  }, [])

  if (loading) {
    return (
      <div className="p-6 text-lg">Loading users...</div>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-indigo-700">
        Admin • Users
      </h1>

      <div className="overflow-x-auto rounded-xl shadow bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <tr>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Joined</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, i) => (
              <tr
                key={i}
                className="border-b hover:bg-indigo-50 transition"
              >
                <td className="p-3">{user.email}</td>
                <td className="p-3 capitalize font-medium">
                  {user.role}
                </td>
                <td className="p-3 text-gray-600">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}