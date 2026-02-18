'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, X, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabaseClient'

export default function DashboardNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [user, setUser] = useState(null)
  const router = useRouter()

  // ✅ Get logged in user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data?.user)
    }
    getUser()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.replace('/login')
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/user-dashboard/dashboard" className="text-2xl font-bold text-blue-600">
          ✈️ TravelBudget
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/user-dashboard/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
            Dashboard
          </Link>
          <Link href="/user-dashboard/trips" className="text-gray-700 hover:text-blue-600 font-medium">
            Trips
          </Link>
          <Link href="/user-dashboard/expenses" className="text-gray-700 hover:text-blue-600 font-medium">
            Expenses
          </Link>
          <Link href="/user-dashboard/reports" className="text-gray-700 hover:text-blue-600 font-medium">
            Reports
          </Link>
          <Link href="/user-dashboard/settings" className="text-gray-700 hover:text-blue-600 font-medium">
            Settings
          </Link>

          {/* Profile Section */}
          <div className="relative flex items-center gap-3 border-l pl-6">

            {/* Profile Circle */}
            <div
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold cursor-pointer"
            >
              {user?.email ? user.email.charAt(0).toUpperCase() : 'U'}
            </div>

            {/* Dropdown */}
            {profileOpen && (
              <div className="absolute right-0 top-14 w-64 bg-white shadow-lg rounded-lg p-4 border">
                <p className="text-sm font-semibold text-gray-800">
                  {user?.email}
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  Logged in user
                </p>

                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="sm"
                  className="w-full flex items-center gap-2 text-gray-700 hover:text-red-600 justify-start"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-gray-700" />
          ) : (
            <Menu className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-50 border-t p-4 space-y-3">
          <Link href="/user-dashboard/dashboard" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Dashboard
          </Link>
          <Link href="/user-dashboard/trips" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Trips
          </Link>
          <Link href="/user-dashboard/expenses" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Expenses
          </Link>
          <Link href="/user-dashboard/reports" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Reports
          </Link>
          <Link href="/user-dashboard/settings" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Settings
          </Link>

          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
            className="w-full flex items-center gap-2 text-gray-700 hover:text-red-600 justify-start"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      )}
    </nav>
  )
}