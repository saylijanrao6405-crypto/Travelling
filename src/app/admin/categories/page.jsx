'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setCategories(data || [])
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const addCategory = async () => {
    const trimmed = name.trim()

    if (!trimmed) return alert('Enter category name')

    // prevent duplicate
    const exists = categories.some(
      c => c.name.toLowerCase() === trimmed.toLowerCase()
    )
    if (exists) return alert('Category already exists')

    setLoading(true)

    const { error } = await supabase
      .from('categories')
      .insert([{ name: trimmed }])

    setLoading(false)

    if (!error) {
      setName('')
      fetchCategories()
    } else {
      alert('Error adding category')
    }
  }

  const deleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return

    await supabase
      .from('categories')
      .delete()
      .eq('id', id)

    fetchCategories()
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6 text-purple-700">
        Categories
      </h1>

      {/* ADD */}
      <div className="mb-6 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New Category"
          className="border p-2 rounded-md w-64 dark:bg-slate-900"
        />

        <button
          onClick={addCategory}
          disabled={loading}
          className="bg-purple-600 text-white px-4 py-2 rounded-md"
        >
          {loading ? 'Adding...' : 'Add'}
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-2">
        {categories.map(cat => (
          <div
            key={cat.id}
            className="p-3 bg-white dark:bg-slate-900 rounded shadow border flex justify-between items-center"
          >
            <span className="font-medium">{cat.name}</span>

            <button
              onClick={() => deleteCategory(cat.id)}
              className="text-red-500 text-sm"
            >
              Delete
            </button>
          </div>
        ))}

        {categories.length === 0 && (
          <p className="text-gray-500 text-sm">
            No categories added yet
          </p>
        )}
      </div>

    </div>
  )
}