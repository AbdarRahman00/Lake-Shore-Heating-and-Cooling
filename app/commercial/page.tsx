'use client';

import React from 'react';
import { Compass, ShieldCheck, Star, Briefcase, CheckCircle2, Phone, Calendar } from 'lucide-react';
import { BUSINESS_DETAILS, JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function CommercialPage() {
  const handleBookClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  };

  const commercialFaqs = [
    { q: 'What types of commercial properties do you service?', a: 'We service a wide variety of local commercial properties throughout the Brainerd Lakes region, including retail storefronts, offices, medical clinics, light industrial buildings, multi-family properties, and resort facilities.' },
    { q: 'Do you offer preventative commercial maintenance contracts?', a: 'Yes! We customize preventative commercial maintenance agreements to fit your specific building needs, covering quarterly filter swaps, diagnostic audits, visual safety checks, and priority standby dispatch waivers.' },
    { q: 'Can you handle commercial rooftop package swaps?', a: 'Absolutely. We specialize in retrofitting old commercial rooftop package units (RTUs), heat pumps, split systems, and commercial ventilation units with modern high-efficiency options.' },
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
                Commercial HVAC Pros
              </span>
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-primary tracking-tight leading-none">
                Reliable Commercial HVAC Services in Nisswa
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Protect your business operations, retail inventory, and employee comforts. Our NATE-certified commercial specialists provide rapid package troubleshooting, system swaps, and bi-annual maintenance contract agreements.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={handleBookClick}
                  className="bg-cta hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Request Corporate Consultation</span>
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
                
                <span className="text-xs font-bold text-accent uppercase tracking-widest block border-b border-slate-800 pb-3">Available Commercial Scope</span>
                
                <div className="space-y-3.5 text-xs text-slate-300 font-semibold">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Commercial rooftop package unit swaps</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Split comfort systems diagnostic & repair</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Bi-annual preventative maintenance logs</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Commercial ventilation visual audits</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Corporate indoor air assessment solutions</span>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-accent shrink-0">
                    <Briefcase className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left text-[10px]">
                    <span className="text-white font-bold block">Business Priority Standby</span>
                    <span className="text-slate-500">Corporate diagnostic priority</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Pricing benchmarks & standards */}
          <div className="bg-white border border-slate-100 p-8 sm:p-12 rounded-3xl shadow-sm space-y-6">
            <h3 className="font-heading font-extrabold text-2xl text-primary border-b border-slate-100 pb-4">Preventative Commercial HVAC Programs</h3>
            <p className="text-slate-500 text-xs leading-relaxed max-w-3xl">
              We offer customizable corporate preventative service plans. Studies verify that regular building HVAC tune-ups extend equipment life by up to 30%, optimize comfort air levels, and reduce costly commercial emergency down-times.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-center">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Quarterly Tune-Ups</span>
                <span className="text-2xl font-heading font-black text-slate-900">Custom Agreement</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Scheduled visual filter swaps</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Rooftop Upgrades</span>
                <span className="text-2xl font-heading font-black text-slate-900">Design-Build Estimates</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Detailed equipment options</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Standby Dispatch</span>
                <span className="text-2xl font-heading font-black text-slate-900">VIP Priority Status</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Under 2 hr dispatch guarantee</span>
              </div>
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="space-y-6 max-w-3xl mx-auto">
            <h3 className="font-heading font-extrabold text-xl text-primary text-center">Commercial HVAC FAQ</h3>
            
            <div className="space-y-4">
              {commercialFaqs.map((faq, idx) => (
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
