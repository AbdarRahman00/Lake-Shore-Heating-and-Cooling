'use client';

import React from 'react';
import { Phone, Calendar, Star, ShieldCheck, Award, Zap } from 'lucide-react';
import { BUSINESS_DETAILS } from '@/lib/schema';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white py-24 sm:py-32 lg:py-40">
      
      {/* Background image container with premium dark mesh overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />
        {/* Sleek slate gradient overlay for readability and premium look */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
      </div>

      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-blue-900/20 blur-[120px] animate-pulse duration-[8000ms]" />
        <div className="absolute -bottom-[30%] -right-[10%] w-[60%] h-[70%] rounded-full bg-blue-800/15 blur-[100px] animate-pulse duration-[6000ms]" />
        
        {/* Decorative Grid Lines */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(var(--color-accent) 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Quick Review Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-sm shadow-md mx-auto lg:mx-0 w-fit">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-200">5.0 Star Rated Local Comfort Experts</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none">
                Reliable Heating & Cooling Services in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Brainerd Lakes Area</span>
              </h1>
              <p className="text-slate-400 font-sans font-medium text-base sm:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Family-owned HVAC experts providing installation, repair, maintenance, and emergency service for homes and businesses throughout central Minnesota.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cta hover:bg-red-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-red-950/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Schedule Service</span>
              </button>
              <a
                href={BUSINESS_DETAILS.phoneFormatted}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-2xl border border-slate-850 hover:border-slate-700 transition-all duration-200"
              >
                <Phone className="w-5 h-5 text-accent" />
                <span>Call (218) 656-0177</span>
              </a>
            </div>

            {/* Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-900">
              
              <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                <div className="w-9 h-9 rounded-xl bg-blue-950/80 border border-blue-900/60 flex items-center justify-center text-accent shrink-0">
                  <Star className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-white block font-bold text-xs">5-Star Rated</span>
                  <span className="text-slate-500 block text-[10px]">Trusted Authority</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                <div className="w-9 h-9 rounded-xl bg-blue-950/80 border border-blue-900/60 flex items-center justify-center text-accent shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-white block font-bold text-xs">Financing Available</span>
                  <span className="text-slate-500 block text-[10px]">Low Monthly Terms</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                <div className="w-9 h-9 rounded-xl bg-blue-950/80 border border-blue-900/60 flex items-center justify-center text-accent shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-white block font-bold text-xs">NATE Certified</span>
                  <span className="text-slate-500 block text-[10px]">Expert Technicians</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                <div className="w-9 h-9 rounded-xl bg-blue-950/80 border border-blue-900/60 flex items-center justify-center text-accent shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-white block font-bold text-xs">Emergency Care</span>
                  <span className="text-slate-500 block text-[10px]">24/7 Rapid Response</span>
                </div>
              </div>

            </div>

          </div>

          {/* Graphical Frame */}
          <div className="lg:col-span-5 hidden lg:flex items-center justify-center relative">
            
            {/* Ambient Backlight */}
            <div className="absolute w-[80%] h-[80%] bg-blue-600/10 blur-[80px] rounded-full" />
            
            {/* Visual Glass Card */}
            <div className="glass-card-dark w-full max-w-md p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl relative z-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
              
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white">
                  <span className="font-heading font-black text-xl">20+</span>
                </div>
                <h3 className="font-heading font-extrabold text-xl text-white pt-2">Local, Family-Owned Legacy</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  We live, play, and work in central Minnesota. Delivering honest assessments, rapid scheduling, and lifetime craftsmanship warranties is our promise to you.
                </p>
              </div>

              <div className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-900 flex items-center justify-center text-emerald-500 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left text-xs">
                  <span className="text-white block font-bold">Licensed & Insured MN Contractor</span>
                  <span className="text-slate-500 block mt-0.5">Compliant with MN Heating Codes</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Dispatch Center Status</span>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-emerald-400 font-bold text-xs">Active Dispatch in Nisswa & Brainerd</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
