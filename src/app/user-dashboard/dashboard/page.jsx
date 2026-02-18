'use client'

import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import BudgetOverview from '@/components/BudgetOverview'
import ExpenseList from '@/components/ExpenseList'
import BudgetAlerts from '@/components/BudgetAlerts'
import { TrendingUp, Settings, Plane, Wallet } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.replace('/login')
  }

  // Temporary demo values (replace later with real data)
  const expenses = []
  const budget = {}
  const totalBudget = 0
  const totalSpent = 0
  const remaining = 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-black transition-colors duration-300">

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Plan smarter trips and track your travel expenses efficiently.
          </p>
        </div>

        {/* Budget Cards */}
        <BudgetOverview
          totalBudget={totalBudget}
          totalSpent={totalSpent}
          remaining={remaining}
        />

        {/* Travel Planner Section */}
        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <Link
            href="/user-dashboard/trips"
            className="p-6 rounded-xl shadow-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:opacity-90 transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <Plane className="w-6 h-6" />
              <h2 className="text-xl font-semibold">Manage Trips</h2>
            </div>
            <p className="text-sm opacity-90">
              Organize destinations, plan itineraries, and control trip budgets.
            </p>
          </Link>

          <Link
            href="/user-dashboard/expenses"
            className="p-6 rounded-xl shadow-md bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <Wallet className="w-6 h-6" />
              <h2 className="text-xl font-semibold">Track Expenses</h2>
            </div>
            <p className="text-sm opacity-90">
              Monitor daily spending and stay within your planned budget.
            </p>
          </Link>

        </div>

        {/* Reports & Settings Quick Access */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <Link
            href="/user-dashboard/reports"
            className="p-5 rounded-lg border border-blue-200 dark:border-slate-700 hover:shadow-md transition flex items-center gap-3"
          >
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span className="font-medium">View Financial Reports</span>
          </Link>

          <Link
            href="/user-dashboard/settings"
            className="p-5 rounded-lg border border-purple-200 dark:border-slate-700 hover:shadow-md transition flex items-center gap-3"
          >
            <Settings className="w-5 h-5 text-purple-600" />
            <span className="font-medium">Account Settings</span>
          </Link>

        </div>

        {/* Budget Alerts */}
        <div className="mt-10">
          <BudgetAlerts budgets={budget} expenses={{}} />
        </div>

        {/* Recent Expenses */}
        <div className="mt-10">
          <ExpenseList expenses={expenses} />
        </div>

      </div>
    </div>
  )
}