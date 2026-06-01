'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, Flame, Snowflake, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExitIntentModalProps {
  onBookClick: () => void;
}

export default function ExitIntentModal({ onBookClick }: ExitIntentModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if dismissed in this session
    const dismissed = sessionStorage.getItem('exit_intent_dismissed');
    if (dismissed) {
      setIsDismissed(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger when mouse leaves the top boundary of the window (moving towards browser tabs)
      if (e.clientY < 20 && !isDismissed) {
        setIsVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    sessionStorage.setItem('exit_intent_dismissed', 'true');
  };

  const handleClaim = () => {
    handleDismiss();
    onBookClick();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300"
        onClick={handleDismiss}
      />

      {/* Pop-up Card */}
      <div className="bg-slate-900 rounded-3xl w-full max-w-lg shadow-2xl relative z-10 overflow-hidden border border-slate-800 text-center p-8 transform transition-all duration-300 animate-fade-up">
        
        {/* Close button */}
        <button 
          onClick={handleDismiss}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Promo details */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/80 text-red-500 text-xs font-bold uppercase tracking-widest mx-auto">
            <Flame className="w-3.5 h-3.5" />
            <span>Limited Time Special</span>
          </div>

          <div className="space-y-2">
            <span className="font-heading font-black text-xs text-accent uppercase tracking-widest block">WAIT! DON'T LEAVE EMPTY HANDED!</span>
            <h3 className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight leading-none">
              SAVE <span className="text-red-500">$50</span>
            </h3>
            <p className="font-heading font-extrabold text-lg text-slate-200">
              On Any Heating or Cooling Repair
            </p>
            <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
              Ensure your family's home remains perfectly comfortable. Claim your discount now and schedule your service today!
            </p>
          </div>

          {/* Badge Grid */}
          <div className="grid grid-cols-2 gap-4 bg-slate-950/40 border border-slate-800/80 p-4 rounded-2xl text-xs text-slate-400 text-left max-w-md mx-auto">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>Valid for Nisswa & Brainerd</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>Expires this Sunday</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>Cannot mix promotions</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>First-time customers</span>
            </div>
          </div>

          {/* Action Trigger */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleClaim}
              className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-red-900/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              <span>Claim My $50 Savings</span>
            </button>
            <button
              onClick={handleDismiss}
              className="text-xs font-semibold text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider"
            >
              No thanks, I prefer paying full price
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
