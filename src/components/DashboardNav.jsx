'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    // TODO: Connect to Supabase
    // await supabase.auth.signOut();
    // router.push('/');
    console.log('[v0] Logout clicked');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          ✈️ TravelBudget
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
            Dashboard
          </Link>
          <Link href="/trips" className="text-gray-700 hover:text-blue-600 font-medium">
            Trips
          </Link>
          <Link href="/expenses" className="text-gray-700 hover:text-blue-600 font-medium">
            Expenses
          </Link>
          <Link href="/reports" className="text-gray-700 hover:text-blue-600 font-medium">
            Reports
          </Link>
          <Link href="/settings" className="text-gray-700 hover:text-blue-600 font-medium">
            Settings
          </Link>

          <div className="flex items-center gap-3 border-l pl-6">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              U
            </div>
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 text-gray-700 hover:text-red-600"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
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
          <Link href="/dashboard" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Dashboard
          </Link>
          <Link href="/trips" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Trips
          </Link>
          <Link href="/expenses" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Expenses
          </Link>
          <Link href="/reports" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
            Reports
          </Link>
          <Link href="/settings" className="block text-gray-700 hover:text-blue-600 font-medium p-2">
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
  );
}
