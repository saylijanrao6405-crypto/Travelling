'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Save } from 'lucide-react';

export default function BudgetForm({ categories, budgets, onUpdateBudget }) {
  const [editingCategory, setEditingCategory] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleEdit = (category) => {
    setEditingCategory(category);
    setEditValue(budgets[category].toString());
  };

  const handleSave = (category) => {
    if (editValue && parseFloat(editValue) > 0) {
      onUpdateBudget(category, editValue);
      setEditingCategory(null);
      setEditValue('');
    }
  };

  const handleCancel = () => {
    setEditingCategory(null);
    setEditValue('');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Budget Settings</h2>
      <div className="space-y-3">
        {categories.map(category => (
          <div key={category} className="border border-gray-200 rounded-lg p-4">
            {editingCategory === category ? (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  {category} Budget
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-2 text-gray-400">$</span>
                    <Input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="pl-7"
                      placeholder="0.00"
                      step="0.01"
                      autoFocus
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleSave(category)}
                    size="sm"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-8"
                  >
                    Save
                  </Button>
                  <Button
                    onClick={handleCancel}
                    size="sm"
                    variant="outline"
                    className="flex-1 h-8 bg-transparent"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{category}</p>
                  <p className="text-sm text-gray-600">${budgets[category].toFixed(2)}</p>
                </div>
                <Button
                  onClick={() => handleEdit(category)}
                  size="sm"
                  variant="outline"
                  className="h-8"
                >
                  Edit
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
