'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, ShieldCheck, Compass, CheckCircle2, ChevronRight, Phone } from 'lucide-react';
import { getMockDispatchTime } from '@/lib/utils';
import { BUSINESS_DETAILS } from '@/lib/schema';

export default function ServiceAreaMap() {
  const [activeCity, setActiveCity] = useState('Nisswa');

  const cities = [
    { name: 'Nisswa', slug: 'nisswa', zip: '56468', tech: 'Austin R.', pop: 'High' },
    { name: 'Brainerd', slug: 'brainerd', zip: '56401', tech: 'Marcus S.', pop: 'Very High' },
    { name: 'Baxter', slug: 'baxter', zip: '56425', tech: 'Trevor K.', pop: 'High' },
    { name: 'Crosslake', slug: 'crosslake', zip: '56442', tech: 'Austin R.', pop: 'Moderate' },
    { name: 'Breezy Point', slug: 'breezy-point', zip: '56472', tech: 'Marcus S.', pop: 'Moderate' },
    { name: 'Crosby', slug: 'crosby', zip: '56441', tech: 'Tyler M.', pop: 'Moderate' },
    { name: 'Pequot Lakes', slug: 'pequot-lakes', zip: '56472', tech: 'Trevor K.', pop: 'High' },
  ];

  const activeCityDetails = cities.find((c) => c.name === activeCity) || cities[0];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto block">
            Our Footprint
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
            Central Minnesota Lakes Area Service Map
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            We provide local dispatch and emergency repair services throughout Crow Wing and Cass Counties. Click on your city below for custom dispatch estimations.
          </p>
        </div>

        {/* Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: City Selector list */}
          <div className="lg:col-span-5 space-y-3.5 flex flex-col justify-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block pl-2">Select Your Location</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {cities.map((city) => (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => setActiveCity(city.name)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between cursor-pointer group ${
                    activeCity === city.name
                      ? 'bg-primary border-primary text-white shadow-lg'
                      : 'bg-slate-50 border-slate-100 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-5 h-5 shrink-0 ${activeCity === city.name ? 'text-accent' : 'text-slate-400'}`} />
                    <span className="font-bold text-sm tracking-wide">{city.name}, MN</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ${
                    activeCity === city.name ? 'text-white' : 'text-slate-500'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Dynamic details and interactive map frame */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-50 border border-slate-100 p-8 rounded-3xl relative overflow-hidden shadow-inner">
            
            {/* Background design elements */}
            <div className="absolute -top-[10%] -right-[10%] w-60 h-60 rounded-full bg-blue-100/40 blur-[80px] pointer-events-none" />

            <div className="space-y-6 relative z-10">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
                <div>
                  <h3 className="font-heading font-black text-2xl text-primary">
                    {activeCityDetails.name}, Minnesota
                  </h3>
                  <span className="text-slate-500 text-xs font-semibold">Postal Code Area: {activeCityDetails.zip}</span>
                </div>
                <div className="bg-emerald-100 border border-emerald-200/50 text-emerald-800 font-bold px-3 py-1.5 rounded-full text-xs flex items-center gap-1.5 w-fit">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Active Local Service</span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="bg-white p-4.5 rounded-2xl border border-slate-200/40 shadow-sm space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Estimated Dispatch</span>
                  <span className="text-primary font-heading font-extrabold text-lg block">
                    {getMockDispatchTime(activeCityDetails.name)}
                  </span>
                  <span className="text-slate-400 text-[10px] leading-none block">From receipt of scheduling call</span>
                </div>

                <div className="bg-white p-4.5 rounded-2xl border border-slate-200/40 shadow-sm space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Local Dispatch Technician</span>
                  <span className="text-primary font-heading font-extrabold text-lg block">
                    {activeCityDetails.tech}
                  </span>
                  <span className="text-slate-400 text-[10px] leading-none block">NATE Certified, Brainerd Lakes Local</span>
                </div>

              </div>

              {/* Service details bullet */}
              <div className="space-y-2 text-slate-600 text-xs leading-relaxed bg-white border border-slate-200/40 p-4.5 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block mb-1">Available Local Programs:</span>
                <div className="grid grid-cols-2 gap-2 text-left font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Emergency heating SOS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Same-day furnace diagnostic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Free heat pump assessment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>AC summer replacements</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Actions Linking to dedicated Local SEO city pages */}
            <div className="pt-8 border-t border-slate-200/60 mt-6 flex flex-col sm:flex-row gap-4 items-center justify-between relative z-10">
              <a
                href={BUSINESS_DETAILS.phoneFormatted}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs transition-all shadow-md"
              >
                <Phone className="w-4 h-4 text-accent" />
                <span>Call Local Dispatch</span>
              </a>
              <Link
                href={`/service-areas/${activeCityDetails.slug}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View {activeCityDetails.name} SEO Landing Page</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
