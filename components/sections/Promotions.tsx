'use client';

import React from 'react';
import { Tag, Calendar, ShieldCheck, Flame, Snowflake, Award } from 'lucide-react';
import { BUSINESS_DETAILS } from '@/lib/schema';

interface PromotionsProps {
  onBookClick: () => void;
}

export default function Promotions({ onBookClick }: PromotionsProps) {
  const promos = [
    {
      title: 'Seasonal Tune-Up Special',
      discount: '$89',
      subtitle: 'Complete Spring AC or Autumn Furnace Maintenance',
      desc: 'Ensure your heating or cooling system runs at code-perfect efficiency. Includes standard 22-point visual safety check, diagnostics inspection, and condenser clean.',
      badge: 'Highly Popular',
      icon: Snowflake,
      color: 'border-blue-100 bg-blue-50/50 text-blue-600',
    },
    {
      title: 'Complete Furnace Replacement',
      discount: '$500 Off',
      subtitle: 'High-Efficiency Lennox System Installation',
      desc: 'Ready to upgrade? Save massive energy costs and reduce utility bills with up to 98% AFUE furnace setups. Lifetime diagnostic waiver & craftsmanship warranty included.',
      badge: 'Best Value',
      icon: Flame,
      color: 'border-red-100 bg-red-50/50 text-red-600',
    },
    {
      title: 'Maintenance Club Membership',
      discount: '$19/mo',
      subtitle: 'Bi-Annual Inspections & VIP Priority Response',
      desc: 'Protect your HVAC systems with continuous coverage. Enjoy priority standby response, 15% discount on parts and repairs, and complete diagnostic fee waivers.',
      badge: 'Continuous Peace',
      icon: Award,
      color: 'border-emerald-100 bg-emerald-50/50 text-emerald-600',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto block">
            Special Promotions
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
            Seasonal Comfort Coupons & HVAC Offers
          </h2>
          <p className="text-slate-500 text-base">
            Take advantage of our exclusive family-owned savings. Mention these active comfort coupon promotions when scheduling your local dispatch repair.
          </p>
        </div>

        {/* Promo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promos.map((promo) => {
            const Icon = promo.icon;
            return (
              <div 
                key={promo.title}
                className="bg-slate-50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-between hover:bg-white hover:border-slate-350 hover:shadow-premium-lg transition-all duration-300 relative group"
              >
                {/* Pop Badge */}
                <div className="absolute top-4 right-4 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                  {promo.badge}
                </div>

                <div className="space-y-6">
                  {/* Icon and Title */}
                  <div className="space-y-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${promo.color}`}>
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-4xl font-heading font-black text-primary tracking-tight block leading-none">{promo.discount}</span>
                      <h3 className="font-heading font-extrabold text-lg text-primary">{promo.title}</h3>
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2 text-left">
                    <span className="text-xs font-bold text-slate-800 block">{promo.subtitle}</span>
                    <p className="text-slate-500 text-xs leading-relaxed font-semibold">{promo.desc}</p>
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-8 border-t border-slate-200/60 mt-6 space-y-3">
                  <button
                    onClick={onBookClick}
                    className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-md transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Claim Offer & Book</span>
                  </button>
                  <div className="flex items-center gap-1.5 justify-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Nisswa & Brainerd Lakes Region</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
