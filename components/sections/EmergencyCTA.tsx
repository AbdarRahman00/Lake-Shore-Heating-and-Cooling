'use client';

import React from 'react';
import { Phone, AlertTriangle, ShieldCheck, Clock } from 'lucide-react';
import { BUSINESS_DETAILS } from '@/lib/schema';

export default function EmergencyCTA() {
  return (
    <section className="bg-red-650 text-white py-14 overflow-hidden relative border-y border-red-750">
      
      {/* Decorative pulse background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute w-[80%] h-[120%] -top-[10%] left-[10%] bg-white/10 blur-[80px] rounded-full animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          
          {/* Details */}
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/80 text-white text-[10px] font-black uppercase tracking-widest mx-auto lg:mx-0 w-fit">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Standby Response Unit</span>
            </div>
            
            <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight leading-none text-white">
              HVAC Emergency? We're Ready To Help Immediately.
            </h2>
            <p className="text-red-100 text-sm font-medium">
              Furnace out on a sub-zero Minnesota night? AC stopped on a boiling weekend? Our certified lakes-area emergency response crew is on standby 24/7.
            </p>
          </div>

          {/* Quick-Dial Button */}
          <div className="shrink-0 space-y-3.5">
            <a
              href={BUSINESS_DETAILS.phoneFormatted}
              className="inline-flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-red-650 hover:text-red-700 font-heading font-black text-xl sm:text-2xl py-5 px-8 rounded-2xl shadow-xl transition-all hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Phone className="w-6 h-6 animate-bounce" />
              <span>(218) 656-0177</span>
            </a>
            
            <div className="flex items-center gap-2 justify-center lg:justify-end text-[10px] text-red-100 font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Standby Dispatch: under 15 min response time</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
