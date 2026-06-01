'use client';

import React from 'react';
import { Heart, Award, ShieldCheck, Star, Users, CheckCircle2, Phone, Calendar } from 'lucide-react';
import { BUSINESS_DETAILS, JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function AboutPage() {
  const handleBookClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  };

  const values = [
    {
      title: 'Certified NATE Craftsmanship',
      desc: 'Our staff undergoes thorough national testing and certification. We do not use uncertified apprentices or raw sub-contractors.',
      icon: Award,
    },
    {
      title: 'Family Pride Ownership',
      desc: 'Ownership is accessible. We answer calls directly and stand behind every single system we install in local neighborhoods.',
      icon: Heart,
    },
    {
      title: 'Straight Up Upfront Pricing',
      desc: 'We quote diagnostics, repairs, and complete replacements upfront with flat fees. Zero hidden charges or surprise markups.',
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />

      <div className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Main Hero Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto lg:mx-0 block">
                Who We Are
              </span>
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-primary tracking-tight leading-none">
                Family-Owned HVAC Pride in the Brainerd Lakes Area
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Lake Shore Heating & Cooling was established on a basic local premise: central Minnesota homeowners deserve dependable heating and cooling services backed by technical expert craftsmanship and transparent pricing. 
              </p>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                We live, work, and play right here in Nisswa. When you contact us, you're not getting a distant corporate dispatcher—you're getting local service pros committed to keeping Crow Wing and Cass County comfortable all winter and summer long.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={handleBookClick}
                  className="bg-cta hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Request Service</span>
                </button>
                <a
                  href={BUSINESS_DETAILS.phoneFormatted}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs transition-all flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  <span>Call (218) 656-0177</span>
                </a>
              </div>
            </div>

            {/* Visual Frame */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="bg-primary text-slate-350 p-8 rounded-3xl relative overflow-hidden shadow-2xl space-y-6">
                <div className="absolute -top-10 -right-10 w-36 h-36 bg-blue-900/20 rounded-full blur-2xl" />
                
                <span className="text-xs font-bold text-accent uppercase tracking-widest block border-b border-slate-800 pb-3">Local Legacy Credentials</span>
                
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold">Serving Central Minnesota for over 20 Years</span>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold">100% NATE Certified Standby Technicians</span>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold">Compliant Licensed & Insured MN Contractor</span>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold">5.0 Star Google Rating with Verified Reviews</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-500 font-bold shrink-0">
                    ★
                  </div>
                  <div className="text-left text-[10px]">
                    <span className="text-white font-bold block">148+ Google Reviews</span>
                    <span className="text-slate-500">Local neighbors verified safety reviews</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Core Values grid */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-accent uppercase tracking-widest">Our Guarantees</span>
              <h2 className="font-heading font-black text-3xl text-primary tracking-tight">The Lake Shore Service Standard</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div 
                    key={v.title}
                    className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-accent flex items-center justify-center shrink-0 border border-blue-100">
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-heading font-extrabold text-base text-primary">{v.title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed font-semibold">{v.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Simple Before/After Project Gallery placeholder */}
          <div className="bg-white border border-slate-100 p-8 sm:p-12 rounded-3xl shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <h3 className="font-heading font-extrabold text-2xl text-primary">Technical Performance Gallery</h3>
                <p className="text-slate-500 text-xs">A snapshot of code-perfect HVAC installs in Crow Wing County.</p>
              </div>
              <div className="bg-blue-50 border border-blue-100 text-accent font-bold px-3 py-1.5 rounded-full text-[10px] w-fit uppercase tracking-widest">
                Real Installations
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center">
              
              <div className="space-y-2 bg-slate-50 border border-slate-100 p-4.5 rounded-2xl">
                <div className="h-44 w-full bg-slate-200 rounded-xl flex items-center justify-center text-slate-400 font-bold text-xs uppercase tracking-widest">
                  [Lennox Gas Furnace Swap]
                </div>
                <span className="font-bold text-slate-800 text-xs block">Lennox Gas Furnace Swap</span>
                <span className="text-slate-500 text-[10px] block">Nisswa home, 98% AFUE install</span>
              </div>

              <div className="space-y-2 bg-slate-50 border border-slate-100 p-4.5 rounded-2xl">
                <div className="h-44 w-full bg-slate-200 rounded-xl flex items-center justify-center text-slate-400 font-bold text-xs uppercase tracking-widest">
                  [Ductless Heat Pump System]
                </div>
                <span className="font-bold text-slate-800 text-xs block">Multi-Zone Mini Split</span>
                <span className="text-slate-500 text-[10px] block">Crosslake cabin, zoned comfort</span>
              </div>

              <div className="space-y-2 bg-slate-50 border border-slate-100 p-4.5 rounded-2xl">
                <div className="h-44 w-full bg-slate-200 rounded-xl flex items-center justify-center text-slate-400 font-bold text-xs uppercase tracking-widest">
                  [High Efficiency AC Swap]
                </div>
                <span className="font-bold text-slate-800 text-xs block">16 SEER AC Condenser</span>
                <span className="text-slate-500 text-[10px] block">Baxter retail shop installation</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}
