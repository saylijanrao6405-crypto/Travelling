'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // get current user
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user ?? null);
    });

    // listen for auth changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
            <span className="text-lg font-bold text-white">✈️</span>
          </div>
          <span className="hidden sm:block text-xl font-bold">
            Travel Budget Planner
          </span>
        </Link>

        {/* Links */}
        <div className="flex items-center space-x-6">

          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link href="/#features" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Features
          </Link>

          {/* 👇 AUTH BASED UI */}
          {!user ? (
            <>
              <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                Login
              </Link>

              <Link href="/signup">
                <button className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white">
                  Sign Up
                </button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-500 px-5 py-2 text-sm font-semibold text-white hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}