'use client';

import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorks from '@/components/HowItWorks';
import TargetUsers from '@/components/TargetUsers';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main
      className="
        relative w-full overflow-x-hidden transition-colors duration-300
        
        bg-gradient-to-b 
        from-slate-50 via-blue-50 to-white 
        
        dark:bg-gradient-to-b 
        dark:from-slate-900 dark:via-slate-950 dark:to-black
        
        text-gray-900 dark:text-gray-100
      "
    >
      
      {/* Navbar */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* Page content */}
      <div className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <TargetUsers />
        <CTASection />
      </div>

      {/* Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
