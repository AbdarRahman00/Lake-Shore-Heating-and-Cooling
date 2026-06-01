'use client';

import React from 'react';
import { Flame, ShieldCheck, Star, Clock, AlertTriangle, ArrowRight, Phone, Calendar } from 'lucide-react';
import { BUSINESS_DETAILS, JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function HeatingPage() {
  const handleBookClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  };

  const heatingFaqs = [
    { q: 'How long does a gas furnace replacement take?', a: 'Most standard residential gas furnace replacements are completed in a single day, typically taking between 4 to 8 hours. Our crew takes care of removing the old unit, configuring the duct transitions, routing the flue pipe, wiring, and commissioning.' },
    { q: 'Why is my furnace blowing cold air?', a: 'This is commonly caused by a dirty air filter blocking airflow (tripping the high-limit safety sensor), a failed igniter, a crack in the heat exchanger, or simple thermostat configuration errors. Call us for a flat-rate diagnostics inspection.' },
    { q: 'How often should I tune-up my heating system?', a: 'We highly suggest an annual autumn tune-up before MN winters arrive. Inspections prevent emergency system failures, maintain clean burners, check for carbon monoxide leaks, and keep active parts warranties compliant.' },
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
                Furnace & Boiler Specialists
              </span>
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-primary tracking-tight leading-none">
                Reliable Heating & Furnace Services in Nisswa
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Nisswa winters are severe. Our certified NATE technicians provide comprehensive heating diagnostics, fast furnace repairs, bi-annual inspections, and high-efficiency system replacements.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={handleBookClick}
                  className="bg-cta hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Service</span>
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
                
                <span className="text-xs font-bold text-accent uppercase tracking-widest block border-b border-slate-800 pb-3">Available Heating Scope</span>
                
                <div className="space-y-3.5 text-xs text-slate-300 font-semibold">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Lennox gas furnace installation</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Diagnostics on any furnace brand</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Standby carbon monoxide testing</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Annual heating tune-ups & clean</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Boiler plumbing & radiant zone checks</span>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-red-500 shrink-0">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left text-[10px]">
                    <span className="text-white font-bold block">Rapid Response standby</span>
                    <span className="text-slate-500">24/7 heating emergencies</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Pricing benchmarks & standards */}
          <div className="bg-white border border-slate-100 p-8 sm:p-12 rounded-3xl shadow-sm space-y-6">
            <h3 className="font-heading font-extrabold text-2xl text-primary border-b border-slate-100 pb-4">Nisswa Heating Diagnostics & Repair Standards</h3>
            <p className="text-slate-500 text-xs leading-relaxed max-w-3xl">
              We charge a straightforward, flat fee of **$89** for heating diagnostics. Our NATE pro arrives in a fully stocked truck to find the issue. If repair is needed, we present flat-rate options. Zero surprise travel charges or dispatch markups.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-center">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Diagnostics Fee</span>
                <span className="text-2xl font-heading font-black text-slate-900">$89</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Flat Rate inspection</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Typical Repairs</span>
                <span className="text-2xl font-heading font-black text-slate-900">$150 - $450</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Excludes major fan motors</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Replacement Systems</span>
                <span className="text-2xl font-heading font-black text-slate-900">From $3,900</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Lennox systems with financing</span>
              </div>
            </div>
          </div>

          {/* Dedicated page FAQ section */}
          <div className="space-y-6 max-w-3xl mx-auto">
            <h3 className="font-heading font-extrabold text-xl text-primary text-center">Heating & Furnace FAQ</h3>
            
            <div className="space-y-4">
              {heatingFaqs.map((faq, idx) => (
                <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-2">
                  <span className="font-heading font-extrabold text-base text-primary block">Q: {faq.q}</span>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-semibold">A: {faq.a}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
