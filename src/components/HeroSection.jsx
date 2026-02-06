'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* 🔹 Gradient Background (VISUAL ONLY) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-100 via-purple-50 to-teal-50 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              <span className="text-balance">Plan Smarter.</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Travel Better.
              </span>
              <br />
              <span className="text-balance">Spend Wisely.</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 text-balance">
              Track expenses, manage budgets, and enjoy stress-free travel with our intuitive expense tracker.
            </p>

            {/* ✅ CTA BUTTONS (CLICKABLE NOW) */}
            <div className="relative z-10 mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/signup">
                <button
                  type="button"
                  className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3 font-semibold text-white shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-purple-700 transition"
                >
                  Get Started
                </button>
              </Link>

              <Link href="/dashboard">
                <button
                  type="button"
                  className="rounded-lg border-2 border-blue-500 px-8 py-3 font-semibold text-blue-600 hover:bg-blue-50 transition"
                >
                  View Demo
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT ILLUSTRATION */}
          <div className="flex items-center justify-center">
            <div className="relative h-80 w-full rounded-3xl bg-gradient-to-br from-blue-200 via-purple-200 to-teal-200 shadow-2xl overflow-hidden pointer-events-none">
              
              {/* Decorative Emojis */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">✈️</div>
                  <div className="text-5xl mb-4">💰</div>
                  <div className="text-5xl">🗺️</div>
                </div>
              </div>

              {/* Animated Circles (VISUAL ONLY) */}
              <div className="absolute top-10 right-10 h-20 w-20 rounded-full bg-white/30 animate-bounce" />
              <div className="absolute bottom-20 left-10 h-32 w-32 rounded-full bg-white/20" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}