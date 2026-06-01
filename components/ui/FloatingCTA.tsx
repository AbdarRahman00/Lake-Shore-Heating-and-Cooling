'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BUSINESS_DETAILS } from '@/lib/schema';

interface FloatingCTAProps {
  onBookClick: () => void;
}

export default function FloatingCTA({ onBookClick }: FloatingCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md transition-all duration-500 ease-out transform',
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-12 opacity-0 pointer-events-none'
      )}
    >
      <div className="glass-card-dark p-3.5 rounded-2xl flex items-center justify-between gap-3 shadow-2xl">
        {/* Call Now Button */}
        <a
          href={BUSINESS_DETAILS.phoneFormatted}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-cta hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all active:scale-[0.98] shadow-md shadow-red-900/30"
        >
          <Phone className="w-4 h-4 animate-bounce" />
          <span>Call Now</span>
        </a>

        {/* Schedule Online Button */}
        <button
          onClick={onBookClick}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-accent hover:from-blue-700 hover:to-blue-600 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all active:scale-[0.98] shadow-md shadow-blue-900/30 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Online</span>
        </button>
      </div>
    </div>
  );
}
