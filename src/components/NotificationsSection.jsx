'use client';

import { useEffect, useState } from 'react';
import { Save, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotificationsSection({ notifications, onUpdate }) {
  // ✅ Safe default values
  const [formData, setFormData] = useState({
    budgetAlerts: false,
    tripReminders: false,
    expenseNotifications: false,
    weeklyReports: false,
    emailUpdates: false,
  });

  const [saved, setSaved] = useState(false);

  // ✅ Update when notifications prop loads
  useEffect(() => {
    if (notifications) {
      setFormData({
        budgetAlerts: notifications.budgetAlerts ?? false,
        tripReminders: notifications.tripReminders ?? false,
        expenseNotifications: notifications.expenseNotifications ?? false,
        weeklyReports: notifications.weeklyReports ?? false,
        emailUpdates: notifications.emailUpdates ?? false,
      });
    }
  }, [notifications]);

  const handleToggle = (key) => {
    setFormData((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    onUpdate(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const notificationSettings = [
    {
      key: 'budgetAlerts',
      title: 'Budget Alerts',
      description: 'Get notified when you exceed or approach your set budget limits',
    },
    {
      key: 'tripReminders',
      title: 'Trip Reminders',
      description: 'Receive reminders for upcoming trips and important dates',
    },
    {
      key: 'expenseNotifications',
      title: 'Expense Notifications',
      description: 'Get notified when you add large expenses or reach spending milestones',
    },
    {
      key: 'weeklyReports',
      title: 'Weekly Reports',
      description: 'Receive a summary of your spending from the past week',
    },
    {
      key: 'emailUpdates',
      title: 'Email Updates',
      description: 'Receive important updates and news about TravelBudget features',
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Notification Preferences
      </h2>

      <div className="space-y-4 max-w-2xl mb-6">
        {notificationSettings.map((setting) => (
          <div
            key={setting.key}
            className="flex items-start p-4 border border-purple-100 rounded-lg hover:bg-purple-50 transition"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Bell className="w-4 h-4 text-purple-600" />
                <h3 className="font-semibold text-gray-900">
                  {setting.title}
                </h3>
              </div>
              <p className="text-sm text-gray-600">
                {setting.description}
              </p>
            </div>

            <label className="flex items-center cursor-pointer ml-4">
              <input
                type="checkbox"
                checked={formData[setting.key]}
                onChange={() => handleToggle(setting.key)}
                className="sr-only"
              />

              <div
                className={`w-12 h-7 rounded-full transition ${
                  formData[setting.key]
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                    : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full transition transform ${
                    formData[setting.key]
                      ? 'translate-x-6'
                      : 'translate-x-0'
                  }`}
                />
              </div>
            </label>
          </div>
        ))}
      </div>

      <Button
        onClick={handleSave}
        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg"
      >
        <Save className="w-4 h-4" />
        Save Notification Settings
      </Button>

      {saved && (
        <p className="text-green-600 text-sm mt-2">
          ✓ Notification settings saved successfully!
        </p>
      )}
    </div>
  );
}
