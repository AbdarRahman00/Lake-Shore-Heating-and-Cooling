'use client';

import React from 'react';
import { Flame, Snowflake, Waves, Wind, Cpu, ShieldCheck, HeartHandshake, Compass, ChevronRight, Phone, Calendar, CheckCircle2 } from 'lucide-react';
import { BUSINESS_DETAILS, JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function ServicesPage() {
  const handleBookClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  };

  const services = [
    {
      title: 'Residential Heating System Services',
      icon: Flame,
      color: 'text-red-500 bg-red-50 border-red-100',
      items: [
        'Furnace Repair & Diagnostics',
        'High-Efficiency Furnace Installation',
        'Heating Maintenance tune-up membership',
        'Boiler repairs and system swaps',
        'Emergency heating SOS lines',
      ],
    },
    {
      title: 'Residential Cooling System Services',
      icon: Snowflake,
      color: 'text-blue-500 bg-blue-50 border-blue-100',
      items: [
        'Central AC Diagnostic Diagnostics',
        'Energy-Efficient Air Conditioning Installation',
        'AC System Cleaning & spring tune-up',
        'Ductless mini split zoning setups',
        'Humidity control systems',
      ],
    },
    {
      title: 'Indoor Air Quality & Ventilation',
      icon: Wind,
      color: 'text-emerald-500 bg-emerald-50 border-emerald-100',
      items: [
        'Whole-house UV air purifiers',
        'Professional media HEPA filters',
        'Whole-house humidifiers',
        'Energy recovery ventilators (ERV)',
        'Ductwork visual inspections',
      ],
    },
    {
      title: 'Commercial HVAC System Solutions',
      icon: Compass,
      color: 'text-amber-500 bg-amber-50 border-amber-100',
      items: [
        'Rooftop HVAC unit replacements',
        'Commercial zoning repair',
        'Annual commercial tune-up agreements',
        'Split comfort system services',
        'Office indoor air assessments',
      ],
    },
  ];

  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />

      <div className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto block">
              What We Do
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-primary tracking-tight">
              Premium Crow Wing County HVAC Services
            </h1>
            <p className="text-slate-500 text-sm sm:text-base">
              Providing NATE-certified residential & commercial furnace installations, cooling tune-ups, IAQ audits, and emergency heating diagnostics.
            </p>
          </div>

          {/* Grid list of services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <div 
                  key={svc.title}
                  className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${svc.color}`}>
                        <Icon className="w-5.5 h-5.5" />
                      </div>
                      <h3 className="font-heading font-extrabold text-lg sm:text-xl text-primary tracking-wide">{svc.title}</h3>
                    </div>

                    <ul className="space-y-3.5 text-xs sm:text-sm text-slate-500">
                      {svc.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          <span className="font-semibold">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 border-t border-slate-100 mt-6 flex justify-between items-center gap-4">
                    <button
                      onClick={handleBookClick}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-5 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Online</span>
                    </button>
                    <a
                      href="tel:+12186560177"
                      className="text-xs font-bold text-slate-800 hover:text-accent flex items-center gap-1 group transition-all"
                    >
                      <span>Call Dispatch</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5" />
                    </a>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Maintenance Member Plan spotlight section */}
          <div id="maintenance" className="bg-primary text-slate-350 p-8 sm:p-12 rounded-3xl relative overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-blue-900/20 rounded-full blur-2xl pointer-events-none" />

            <div className="lg:col-span-7 space-y-6 relative z-10">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block">HVAC Maintenance Plans</span>
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight leading-none">
                The Lake Shore Comfort Club Membership
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-semibold">
                Protect your heating & cooling replacement investments. Annual tune-ups are required by major manufacturers to keep active system warranties valid. Our VIP program makes scheduling easy and keeps diagnostic fees waived.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Bi-annual HVAC safety inspections</span>
                </div>
                <div className="flex gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Diagnostic fee waivers on repair calls</span>
                </div>
                <div className="flex gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>15% discount on parts and repairs</span>
                </div>
                <div className="flex gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Priority emergency standby scheduling</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative z-10 flex flex-col justify-center items-center text-center bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800">
              <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest block">Membership Fee</span>
              <div className="flex items-baseline justify-center gap-0.5 mt-2 mb-4">
                <span className="text-4xl font-heading font-black text-white">$19</span>
                <span className="text-slate-400 text-xs font-bold">/ month</span>
              </div>

              <button
                onClick={handleBookClick}
                className="w-full bg-cta hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <HeartHandshake className="w-4.5 h-4.5" />
                <span>Join Comfort Club</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
