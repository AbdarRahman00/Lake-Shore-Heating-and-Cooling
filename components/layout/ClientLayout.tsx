'use client';

import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import BookServiceModal from '../ui/BookServiceModal';
import ExitIntentModal from '../ui/ExitIntentModal';
import FloatingCTA from '../ui/FloatingCTA';

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [isBookOpen, setIsBookOpen] = useState(false);

  React.useEffect(() => {
    const handleOpen = () => setIsBookOpen(true);
    window.addEventListener('open-booking-modal', handleOpen);
    return () => window.removeEventListener('open-booking-modal', handleOpen);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Sticky Navigation Header */}
      <Header onBookClick={() => setIsBookOpen(true)} />

      {/* Primary Page Content */}
      <main className="flex-grow pt-[72px] lg:pt-[80px]">
        {children}
      </main>

      {/* Premium Footer */}
      <Footer />

      {/* Persistent Floating Quick Action CTAs (Mobile Call Now & SOS) */}
      <FloatingCTA onBookClick={() => setIsBookOpen(true)} />

      {/* Multi-Step Service Booking Modal Form */}
      <BookServiceModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />

      {/* Exit Intent Seasonal Tune-Up Promotion Modal */}
      <ExitIntentModal onBookClick={() => setIsBookOpen(true)} />
    </div>
  );
}
