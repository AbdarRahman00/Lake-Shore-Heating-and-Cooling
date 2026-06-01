'use client';

import React from 'react';
import Link from 'next/link';
import { Flame, Snowflake, Waves, Wind, Compass, ShieldAlert, Cpu, HeartHandshake, ChevronRight } from 'lucide-react';

export default function ServicesGrid() {
  const serviceCards = [
    {
      title: 'Heating Services',
      desc: 'Furnace installation, fast repairs, maintenance tune-ups, and boiler solutions for cold MN winters.',
      icon: Flame,
      colorClass: 'text-red-500 bg-red-50/50 border-red-100',
      href: '/heating',
    },
    {
      title: 'Cooling Services',
      desc: 'AC repairs, energy-efficient replacements, tune-ups, and humidity management for hot summers.',
      icon: Snowflake,
      colorClass: 'text-blue-500 bg-blue-50/50 border-blue-100',
      href: '/cooling',
    },
    {
      title: 'Ductless Mini Splits',
      desc: 'Zoned high-efficiency heating and cooling for garages, additions, and rooms with hot or cold spots.',
      icon: Cpu,
      colorClass: 'text-indigo-500 bg-indigo-50/50 border-indigo-100',
      href: '/ductless',
    },
    {
      title: 'Commercial HVAC',
      desc: 'Rooftop packaging, zoning controls, duct solutions, and commercial HVAC maintenance agreements.',
      icon: Compass,
      colorClass: 'text-amber-500 bg-amber-50/50 border-amber-100',
      href: '/commercial',
    },
    {
      title: 'Indoor Air Quality',
      desc: 'Whole-house UV purifiers, professional HEPA media filters, and humidifier/dehumidifier integration.',
      icon: Wind,
      colorClass: 'text-emerald-500 bg-emerald-50/50 border-emerald-100',
      href: '/services',
    },
    {
      title: 'Boilers & Radiants',
      desc: 'Expert hot water boiler repairs, zone valve troubleshooting, and energy-efficient system swaps.',
      icon: Waves,
      colorClass: 'text-cyan-500 bg-cyan-50/50 border-cyan-100',
      href: '/services',
    },
    {
      title: 'Water Heaters',
      desc: 'Reliable tankless and standard tank water heater installations, element repairs, and flushing.',
      icon: ShieldAlert,
      colorClass: 'text-orange-500 bg-orange-50/50 border-orange-100',
      href: '/services',
    },
    {
      title: 'Maintenance Plans',
      desc: 'Bi-annual tune-ups, priority scheduling, lifetime diagnostic waivers, and 15% discount on parts.',
      icon: HeartHandshake,
      colorClass: 'text-rose-500 bg-rose-50/50 border-rose-100',
      href: '/services#maintenance',
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            Expert Craftsmanship
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
            Premium Residential & Commercial HVAC Services
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We deliver state-of-the-art heating, air conditioning, and ventilation services engineered for peak efficiency and Nisswa climate conditions.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((card) => {
            const Icon = card.icon;
            return (
              <div 
                key={card.title}
                className="group relative bg-white border border-slate-100 rounded-3xl p-6.5 shadow-premium hover:shadow-premium-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Decorative border highlight */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent to-transparent group-hover:from-secondary group-hover:to-accent transition-all duration-300" />

                <div className="space-y-4">
                  {/* Icon Frame */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 ${card.colorClass}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-lg text-primary group-hover:text-accent transition-colors duration-200">
                      {card.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

                {/* Link */}
                <div className="pt-6">
                  <Link 
                    href={card.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-accent group-hover:gap-2 transition-all"
                  >
                    <span>Learn More</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
