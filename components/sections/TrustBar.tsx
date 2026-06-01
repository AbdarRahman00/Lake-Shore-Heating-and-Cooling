'use client';

import React from 'react';
import { ShieldCheck, Award, Star, Flame, Zap, Heart } from 'lucide-react';

export default function TrustBar() {
  const credentials = [
    { text: '20+ Years Experience', icon: Award },
    { text: 'Family Owned & Operated', icon: Heart },
    { text: 'Licensed, Bonded & Insured', icon: ShieldCheck },
    { text: 'Flexible Financing Available', icon: Star },
    { text: '24/7 Emergency Repairs', icon: Zap },
  ];

  return (
    <div className="bg-slate-900 border-y border-slate-800 py-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Desktop grid, mobile horizontal scroll */}
        <div className="flex flex-nowrap md:flex-wrap items-center justify-between gap-6 overflow-x-auto no-scrollbar md:overflow-visible pb-3 md:pb-0">
          
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <div 
                key={idx}
                className="flex items-center space-x-3 shrink-0 mx-auto md:mx-0 bg-slate-950/40 p-3 px-4 rounded-xl border border-slate-850/60 shadow-inner"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-950 flex items-center justify-center text-accent shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-sm font-bold text-slate-100 tracking-wide">{cred.text}</span>
              </div>
            );
          })}

        </div>

      </div>
    </div>
  );
}
