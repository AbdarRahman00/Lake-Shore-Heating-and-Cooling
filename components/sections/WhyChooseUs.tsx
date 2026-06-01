'use client';

import React from 'react';
import { ShieldCheck, Heart, CircleDollarSign, Clock, Users, Wrench } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      title: 'Family-Owned Company',
      desc: 'We are committed to building long-term customer relationships based on family values, integrity, and trust.',
      icon: Heart,
      color: 'text-rose-600 bg-rose-50 border-rose-100',
    },
    {
      title: 'Honest, Flat Pricing',
      desc: 'Upfront prices, straightforward flat diagnostic charges, and detailed options. Absolutely no hidden surprises.',
      icon: CircleDollarSign,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      title: 'NATE Expert Technicians',
      desc: 'Our staff undergoes continuous NATE certification exams and manufacturer training to handle any custom setup.',
      icon: ShieldCheck,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'Rapid Response Dispatch',
      desc: 'Fast service turnarounds throughout Nissan, Brainerd, and the lakes region. We respect your scheduling needs.',
      icon: Clock,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
    {
      title: 'Flexible Financing Options',
      desc: 'Tailored payment terms, low-interest options, and immediate approvals to keep custom systems affordable.',
      icon: Users,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    },
    {
      title: 'Lifetime Craftsmanship',
      desc: 'Over 20 years of experience delivering robust engineering, clean pipe routing, and code-perfect setups.',
      icon: Wrench,
      color: 'text-orange-600 bg-orange-50 border-orange-100',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit block">
              Lake Shore Standard
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
              Why Central Minnesota Chooses Lake Shore HVAC
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-slate-500 text-sm leading-relaxed">
              We stand apart from large corporate entities by providing dedicated service engineering, family ownership oversight, and certified technical craftsmanship.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <div 
                key={point.title}
                className="bg-slate-50/50 hover:bg-white border border-slate-100 rounded-3xl p-6.5 shadow-premium hover:shadow-premium-lg transition-all duration-300 flex items-start gap-4 group"
              >
                {/* Icon Container */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 group-hover:scale-105 transition-transform ${point.color}`}>
                  <Icon className="w-5.5 h-5.5" />
                </div>
                
                {/* Details */}
                <div className="space-y-1.5">
                  <h3 className="font-heading font-extrabold text-base text-primary group-hover:text-accent transition-colors duration-200">
                    {point.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
