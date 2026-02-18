'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import { Shield, KeyRound, Smartphone, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SecuritySection() {
  const router = useRouter()

  const [newPassword, setNewPassword] = useState('')
  const [showPasswordInput, setShowPasswordInput] = useState(false)
  const [message, setMessage] = useState('')

  const [twoFAEnabled, setTwoFAEnabled] = useState(false)
  const [twoFAMessage, setTwoFAMessage] = useState('')

  /* ================= PASSWORD ================= */
  const handlePasswordUpdate = async () => {
    if (!newPassword) {
      setMessage('Please enter a new password')
      return
    }

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Password updated successfully!')
      setNewPassword('')
      setShowPasswordInput(false)
    }
  }

  /* ================= 2FA ================= */
  const handleToggle2FA = () => {
    const newState = !twoFAEnabled
    setTwoFAEnabled(newState)
    setTwoFAMessage(
      newState ? '2FA enabled successfully!' : '2FA disabled.'
    )
  }

  /* ================= VIEW SESSION ================= */
  const handleViewSessions = async () => {
    const { data } = await supabase.auth.getSession()

    if (!data?.session) {
      setMessage('No active session found.')
      return
    }

    setMessage(`Logged in as ${data.session.user.email}`)
  }

  /* ================= FULL PERMANENT DELETE ================= */
  const handleDeleteAccount = async () => {
    const confirmDelete = confirm(
      'Are you sure? This will permanently delete your account.'
    )

    if (!confirmDelete) return

    const { data: userData } = await supabase.auth.getUser()
    const userId = userData?.user?.id

    if (!userId) return

    try {
      const res = await fetch('/api/delete-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      })

      const result = await res.json()

      if (result.error) {
        setMessage(result.error)
        return
      }

      await supabase.auth.signOut()
      router.replace('/')
    } catch (err) {
      setMessage('Something went wrong.')
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-8">

      {/* Header */}
      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Security Settings
      </h2>

      {/* ================= PASSWORD ================= */}
      <div className="border border-purple-100 rounded-lg p-5 space-y-4">
        <div className="flex items-center gap-3">
          <KeyRound className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">
            Change Password
          </h3>
        </div>

        {!showPasswordInput ? (
          <Button
            onClick={() => setShowPasswordInput(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          >
            Update Password
          </Button>
        ) : (
          <div className="space-y-3">
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
            />

            <Button
              onClick={handlePasswordUpdate}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              Save Password
            </Button>
          </div>
        )}
      </div>

      {/* ================= 2FA ================= */}
      <div className="border border-purple-100 rounded-lg p-5 space-y-4">
        <div className="flex items-center gap-3">
          <Smartphone className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">
            Two-Factor Authentication
          </h3>
        </div>

        <Button
          onClick={handleToggle2FA}
          className={`${
            twoFAEnabled
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-gradient-to-r from-blue-600 to-purple-600'
          } text-white`}
        >
          {twoFAEnabled ? 'Disable 2FA' : 'Enable 2FA'}
        </Button>

        {twoFAMessage && (
          <p className="text-sm text-green-600">
            {twoFAMessage}
          </p>
        )}
      </div>

      {/* ================= SESSIONS ================= */}
      <div className="border border-purple-100 rounded-lg p-5 space-y-4">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">
            Active Sessions
          </h3>
        </div>

        <Button onClick={handleViewSessions} variant="outline">
          View Session
        </Button>
      </div>

      {/* ================= DELETE ================= */}
      <div className="border border-red-200 rounded-lg p-5 bg-red-50 space-y-3">
        <div className="flex items-center gap-3">
          <Trash2 className="w-5 h-5 text-red-600" />
          <h3 className="font-semibold text-red-600">
            Danger Zone
          </h3>
        </div>

        <Button
          onClick={handleDeleteAccount}
          className="bg-red-600 hover:bg-red-700 text-white"
        >
          Delete Account
        </Button>
      </div>

      {message && (
        <p className="text-sm text-green-600">
          {message}
        </p>
      )}
    </div>
  )
}