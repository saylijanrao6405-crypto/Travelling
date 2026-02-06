'use client';

import { useState } from 'react';
import DashboardNav from '@/components/DashboardNav';
import ProfileSection from '@/components/ProfileSection';
import PreferencesSection from '@/components/PreferencesSection';
import NotificationsSection from '@/components/NotificationsSection';
import SecuritySection from '@/components/SecuritySection';
import { User, Settings, Bell, Lock } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    avatar: 'JD',
  });

  const [preferences, setPreferences] = useState({
    currency: 'USD',
    dateFormat: 'MM/DD/YYYY',
    theme: 'light',
    language: 'English',
  });

  const [notifications, setNotifications] = useState({
    budgetAlerts: true,
    tripReminders: true,
    expenseNotifications: true,
    weeklyReports: false,
    emailUpdates: true,
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
  ];

  const handleProfileUpdate = (updatedProfile) => {
    setUserProfile(updatedProfile);
  };

  const handlePreferencesUpdate = (updatedPreferences) => {
    setPreferences(updatedPreferences);
  };

  const handleNotificationsUpdate = (updatedNotifications) => {
    setNotifications(updatedNotifications);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardNav />

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account preferences and security</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 mb-8">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap border-b-2 transition ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-blue-600'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'profile' && (
              <ProfileSection profile={userProfile} onUpdate={handleProfileUpdate} />
            )}
            {activeTab === 'preferences' && (
              <PreferencesSection preferences={preferences} onUpdate={handlePreferencesUpdate} />
            )}
            {activeTab === 'notifications' && (
              <NotificationsSection notifications={notifications} onUpdate={handleNotificationsUpdate} />
            )}
            {activeTab === 'security' && (
              <SecuritySection />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
