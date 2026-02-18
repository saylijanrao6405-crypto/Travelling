'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Lock, AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: signInError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      })

    if (signInError) {
      setError(signInError.message)
      setLoading(false)
      return
    }

    const user = data.user

    if (!user) {
      setError('Login failed.')
      setLoading(false)
      return
    }

    // ✅ EMAIL BASED ADMIN CHECK
    if (user.email === 'saylijanrao6405@gmail.com') {
      router.replace('/admin')
    } else {
      router.replace('/user-dashboard/dashboard')
    }

    setLoading(false)
  }

  return (
    <div className="
      min-h-screen flex items-center justify-center px-4
      bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50
      dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-950 dark:to-black
      transition-colors duration-300
    ">
      <div className="
        w-full max-w-md p-8 rounded-xl shadow-lg border
        bg-white dark:bg-slate-900
        border-gray-200 dark:border-slate-700
        transition-colors duration-300
      ">

        <h1 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome Back
        </h1>

        <p className="text-center text-gray-600 dark:text-gray-300 mb-6">
          Login to your Travel Budget Planner account
        </p>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 p-3 rounded mb-4">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-9"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-9"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
          Don’t have an account?{' '}
          <Link
            href="/signup"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}
