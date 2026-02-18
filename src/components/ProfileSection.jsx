'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export default function ProfileSection({ profile, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    avatar_url: '',
  })

  // ✅ Load profile safely (prevents uncontrolled error)
  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        avatar_url: profile.avatar_url || '',
      })
    }
  }, [profile])

  const handleSave = () => {
    onUpdate(formData)
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">

      {/* Profile Picture */}
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
          {formData.full_name
            ? formData.full_name.charAt(0).toUpperCase()
            : 'U'}
        </div>

        <div>
          <p className="text-sm text-gray-600">
            PNG, JPG up to 10MB
          </p>
          <button className="text-purple-600 text-sm font-medium hover:underline">
            Change Picture
          </button>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-purple-600 mb-2">
            Name
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.full_name}
              onChange={(e) =>
                setFormData({ ...formData, full_name: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
            />
          ) : (
            <p className="text-gray-800">{formData.full_name || '-'}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-purple-600 mb-2">
            Email
          </label>
          <p className="text-gray-800">{formData.email || '-'}</p>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-purple-600 mb-2">
            Phone
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
            />
          ) : (
            <p className="text-gray-800">{formData.phone || '-'}</p>
          )}
        </div>

      </div>

      {/* Buttons */}
      <div>
        {isEditing ? (
          <div className="flex gap-3">
            <Button
              onClick={handleSave}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              Save Changes
            </Button>

            <Button
              variant="outline"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => setIsEditing(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          >
            Edit Profile
          </Button>
        )}
      </div>

    </div>
  )
}
