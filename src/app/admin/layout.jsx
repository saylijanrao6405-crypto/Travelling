'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'

export default function AdminLayout({ children }) {
  const router = useRouter()
  const pathname = usePathname()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAdmin = async () => {
      const { data } = await supabase.auth.getUser()
      const user = data?.user

      // ❌ Not logged in
      if (!user) {
        router.replace('/login')
        return
      }

      // ❌ Not admin email
      if (user.email !== 'saylijanrao6405@gmail.com') {
        router.replace('/user-dashboard/dashboard')
        return
      }

      // ✅ Valid admin
      setLoading(false)
    }

    checkAdmin()
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Checking admin access...
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-700 to-purple-700 text-white p-6 flex flex-col shadow-xl">

        <h2 className="text-2xl font-bold mb-8">
          Admin Panel
        </h2>

        <nav className="flex flex-col gap-3 flex-1">
          <SidebarLink href="/admin" label="Dashboard" pathname={pathname} />
          <SidebarLink href="/admin/users" label="Users" pathname={pathname} />
          <SidebarLink href="/admin/trips" label="Trips" pathname={pathname} />
          <SidebarLink href="/admin/expenses" label="Expenses" pathname={pathname} />
          <SidebarLink href="/admin/categories" label="Categories" pathname={pathname} />
          <SidebarLink href="/admin/reports" label="Reports" pathname={pathname} />
          <SidebarLink href="/admin/settings" label="Settings" pathname={pathname} />
        </nav>

        <button
          onClick={async () => {
            await supabase.auth.signOut()
            router.replace('/login')
          }}
          className="mt-6 bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-8 overflow-y-auto">
        {children}
      </main>

    </div>
  )
}

function SidebarLink({ href, label, pathname }) {
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`block px-4 py-2 rounded-lg transition
        ${isActive ? 'bg-white text-indigo-700 font-semibold' : 'hover:bg-white/20'}
      `}
    >
      {label}
    </Link>
  )
}
