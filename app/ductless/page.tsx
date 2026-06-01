'use client';

import React from 'react';
import { Cpu, ShieldCheck, Star, Sparkles, CheckCircle2, Phone, Calendar } from 'lucide-react';
import { BUSINESS_DETAILS, JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function DuctlessPage() {
  const handleBookClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  };

  const miniSplitFaqs = [
    { q: 'How does a ductless mini-split system work?', a: 'Ductless systems consist of an outdoor condenser connected to one or more indoor air handlers by a small copper line set and electrical wire. They do not require bulky air ducts. The indoor handlers are mounted directly to the wall and deliver quiet comfort zone control.' },
    { q: 'Can ductless systems heat a home in Minnesota winters?', a: 'Yes! Our high-performance cold-climate heat pump mini-splits are engineered to provide efficient, reliable heat even at sub-zero temperatures (as low as -15°F to -22°F). They are an exceptional primary or secondary heating option.' },
    { q: 'How many zones can I install with a single outdoor unit?', a: 'A standard residential multi-zone outdoor condenser can support between 2 to 5 individual indoor wall, ceiling cassette, or floor-mounted handlers, giving you perfect zone temperature control.' },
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
                Zoned Comfort Experts
              </span>
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-primary tracking-tight leading-none">
                Ductless Mini-Splits in the Brainerd Lakes Area
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Looking to add heating or cooling to an addition, cabin, sunroom, or garage without bulky ducts? Our high-efficiency ductless systems provide quiet, dedicated zoned comfort.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={handleBookClick}
                  className="bg-cta hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Request Custom Quote</span>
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
                
                <span className="text-xs font-bold text-accent uppercase tracking-widest block border-b border-slate-800 pb-3">Ductless Mini Split Benefits</span>
                
                <div className="space-y-3.5 text-xs text-slate-300 font-semibold">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Up to 30 SEER high efficiency rating</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Independent temperature zone controls</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>No bulky air duct installations required</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Incredibly quiet whisper-fan operation</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>EPA compliant eco-friendly refrigerants</span>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-accent shrink-0">
                    <Cpu className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left text-[10px]">
                    <span className="text-white font-bold block">Inverter Technology</span>
                    <span className="text-slate-500">Peak energy savings</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Core values block */}
          <div className="bg-white border border-slate-100 p-8 sm:p-12 rounded-3xl shadow-sm space-y-6">
            <h3 className="font-heading font-extrabold text-2xl text-primary border-b border-slate-100 pb-4">Zoned Efficiency & Cost Performance</h3>
            <p className="text-slate-500 text-xs leading-relaxed max-w-3xl">
              Ductless comfort systems are incredibly versatile. They operate on advanced variable-speed inverter compressors, which scale output precisely to match comfort loads. Because they bypass thermal loss typical of residential air ducts, they use up to 40% less energy than standard central systems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-center">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Single-Zone Swaps</span>
                <span className="text-2xl font-heading font-black text-slate-900">From $2,900</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Fully installed line-sets</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Multi-Zone Setups</span>
                <span className="text-2xl font-heading font-black text-slate-900">From $4,900</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Up to 3 zone comfort handlers</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Utility Rebates</span>
                <span className="text-2xl font-heading font-black text-slate-900">Up to $1,500</span>
                <span className="text-slate-500 text-[10px] block font-semibold">Local electric utility rebates</span>
              </div>
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="space-y-6 max-w-3xl mx-auto">
            <h3 className="font-heading font-extrabold text-xl text-primary text-center">Ductless Mini Split FAQ</h3>
            
            <div className="space-y-4">
              {miniSplitFaqs.map((faq, idx) => (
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
