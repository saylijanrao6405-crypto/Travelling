'use client'

import { useEffect, useState } from 'react'
import DashboardNav from '@/components/DashboardNav'
import ProfileSection from '@/components/ProfileSection'
import PreferencesSection from '@/components/PreferencesSection'
import NotificationsSection from '@/components/NotificationsSection'
import SecuritySection from '@/components/SecuritySection'
import { User, Settings, Bell, Lock } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [loading, setLoading] = useState(true)

  const [userId, setUserId] = useState(null)
  const [profile, setProfile] = useState(null)
  const [preferences, setPreferences] = useState(null)
  const [notifications, setNotifications] = useState(null)

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
  ]

  // 🔥 Theme Apply Function
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      setLoading(true)

      const { data: authData } = await supabase.auth.getUser()
      const user = authData?.user

      if (!user) {
        setLoading(false)
        return
      }

      const uid = user.id
      setUserId(uid)

      // ===== PROFILE =====
      let { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', uid)
        .single()

      if (!profileData) {
        const { data: newProfile } = await supabase
          .from('profiles')
          .insert({
            id: uid,
            email: user.email,
            full_name: user.user_metadata?.full_name || '',
          })
          .select()
          .single()

        profileData = newProfile
      }

      // ===== PREFERENCES =====
      let { data: prefData } = await supabase
        .from('preferences')
        .select('*')
        .eq('user_id', uid)
        .single()

      if (!prefData) {
        const { data: newPref } = await supabase
          .from('preferences')
          .insert({
            user_id: uid,
            currency: 'INR',
            theme: 'light',
          })
          .select()
          .single()

        prefData = newPref
      }

      // 🔥 Apply saved theme globally
      if (prefData?.theme) {
        applyTheme(prefData.theme)
        localStorage.setItem('theme', prefData.theme)
      }

      // ===== NOTIFICATIONS =====
      let { data: notifData } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', uid)
        .single()

      if (!notifData) {
        const { data: newNotif } = await supabase
          .from('notifications')
          .insert({
            user_id: uid,
            email_alerts: true,
            push_alerts: true,
          })
          .select()
          .single()

        notifData = newNotif
      }

      setProfile(profileData)
      setPreferences(prefData)
      setNotifications(notifData)
      setLoading(false)
    }

    loadEverything()
  }, [])

  // ===== UPDATE HANDLERS =====

  const handleProfileUpdate = async (updated) => {
    setProfile(updated)

    await supabase
      .from('profiles')
      .update({
        full_name: updated.full_name,
        phone: updated.phone,
        avatar_url: updated.avatar_url,
      })
      .eq('id', userId)
  }

  const handlePreferencesUpdate = async (updated) => {
    setPreferences(updated)

    // 🔥 Apply theme instantly
    if (updated.theme) {
      applyTheme(updated.theme)
      localStorage.setItem('theme', updated.theme)
    }

    await supabase
      .from('preferences')
      .update(updated)
      .eq('user_id', userId)
  }

  const handleNotificationsUpdate = async (updated) => {
    setNotifications(updated)

    await supabase
      .from('notifications')
      .update(updated)
      .eq('user_id', userId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 transition-colors duration-300">
      <DashboardNav />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Manage your account preferences and security
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md border border-gray-200 dark:border-slate-700 transition-colors duration-300">
          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-slate-700">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'text-purple-600 border-purple-600'
                      : 'text-gray-600 dark:text-gray-300 border-transparent hover:text-blue-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Content */}
          <div className="p-6">
            {loading && (
              <p className="text-gray-500 dark:text-gray-400">
                Loading settings...
              </p>
            )}

            {!loading && activeTab === 'profile' && (
              <ProfileSection
                profile={profile}
                onUpdate={handleProfileUpdate}
              />
            )}

            {!loading && activeTab === 'preferences' && (
              <PreferencesSection
                preferences={preferences}
                onUpdate={handlePreferencesUpdate}
              />
            )}

            {!loading && activeTab === 'notifications' && (
              <NotificationsSection
                notifications={notifications}
                onUpdate={handleNotificationsUpdate}
              />
            )}

            {!loading && activeTab === 'security' && <SecuritySection />}
          </div>
        </div>
      </div>
    </div>
  )
}