'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import {
  LayoutDashboard,
  Plane,
  Wallet,
  BarChart3,
  Settings,
  LogOut
} from 'lucide-react'

export default function UserDashboardLayout({ children }) {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.replace('/login')
  }

  const navItem = (href, icon, label) => (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg transition
        ${
          pathname === href
            ? 'bg-white text-blue-700 font-semibold shadow'
            : 'hover:bg-white/20'
        }`}
    >
      {icon}
      {label}
    </Link>
  )

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-slate-950">

      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-700 to-purple-700 text-white p-6 flex flex-col shadow-xl">

        <h2 className="text-2xl font-bold mb-10 tracking-wide">
          TravelBudget
        </h2>

        <nav className="space-y-3 flex-1">

          {navItem(
            '/user-dashboard/dashboard',
            <LayoutDashboard size={18} />,
            'Dashboard'
          )}

          {navItem(
            '/user-dashboard/trips',
            <Plane size={18} />,
            'Trips'
          )}

          {navItem(
            '/user-dashboard/expenses',
            <Wallet size={18} />,
            'Expenses'
          )}

          {navItem(
            '/user-dashboard/reports',
            <BarChart3 size={18} />,
            'Reports'
          )}

          {navItem(
            '/user-dashboard/settings',
            <Settings size={18} />,
            'Settings'
          )}
        </nav>

        <div className="border-t border-white/30 pt-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        {children}
      </main>

    </div>
  )
}