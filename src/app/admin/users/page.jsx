'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminUsers() {
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })

    setUsers(data || [])
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const toggleStatus = async (id, status) => {
    if (!confirm('Change status?')) return

    await supabase
      .from('profiles')
      .update({
        status: status === 'active' ? 'blocked' : 'active'
      })
      .eq('id', id)

    fetchUsers()
  }

  const promote = async (id) => {
    if (!confirm('Make admin?')) return

    await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', id)

    fetchUsers()
  }

  const deleteUser = async (id) => {
    if (!confirm('Delete user?')) return

    await supabase.from('profiles').delete().eq('id', id)

    fetchUsers()
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-700 mb-6">
        Users
      </h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-purple-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-t">
                <td className="p-4">{user.full_name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.role}</td>
                <td className="p-4">{user.status}</td>
                <td className="p-4 space-x-2">
                  <button
                    onClick={() =>
                      toggleStatus(user.id, user.status)
                    }
                    className="px-3 py-1 bg-yellow-500 text-white rounded text-xs"
                  >
                    Block/Unblock
                  </button>

                  <button
                    onClick={() => promote(user.id)}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-xs"
                  >
                    Make Admin
                  </button>

                  <button
                    onClick={() => deleteUser(user.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
