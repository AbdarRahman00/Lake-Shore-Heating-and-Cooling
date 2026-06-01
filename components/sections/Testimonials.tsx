'use client';

import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BUSINESS_DETAILS } from '@/lib/schema';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      name: 'Robert M.',
      city: 'Nisswa, MN',
      date: '2 weeks ago',
      rating: 5,
      title: 'Flawless Furnace Replacement!',
      text: 'Our furnace went out on a freezing Sunday night. Austin arrived in under 30 minutes, diagnosed the crack in the heat exchanger, and explained our options clearly. By Monday afternoon, their crew had a high-efficiency Lennox furnace fully installed. Clean piping, code compliant, and extremely quiet. Highly recommend these family-owned experts!',
    },
    {
      name: 'Sarah L.',
      city: 'Brainerd, MN',
      date: '1 month ago',
      rating: 5,
      title: 'Honest Pricing & Fast Response',
      text: 'Another company told me my AC unit needed a full $9,000 replacement. I called Lake Shore for a second opinion. Trevor came out, diagnosed a simple blown capacitor, replaced it immediately, and performed a summer tune-up for under $200. Clean, professional, and completely honest. They have earned my lifetime business!',
    },
    {
      name: 'Michael P.',
      city: 'Crosslake, MN',
      date: '3 months ago',
      rating: 5,
      title: 'Amazing Ductless Install',
      text: 'We had Lake Shore install a ductless mini-split system in our newly finished garage and loft cabin. The line routing is incredibly clean, and the multi-zone remote controls are perfect. They worked meticulously, protected our hardwood floors, and explained every feature of the new heat pump. Best HVAC contractor in Nisswa!',
    },
    {
      name: 'Jessica T.',
      city: 'Baxter, MN',
      date: '2 months ago',
      rating: 5,
      title: 'Highly Professional Commercial Work',
      text: 'We hire Lake Shore for our retail building maintenance contract. They swapped out two old rooftop units last autumn and our heating utility bills dropped by 25%. They are dependable, prompt, and their certified technicians really know their stuff. Family ownership makes a massive difference in customer care.',
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      
      {/* Decorative quote icon */}
      <div className="absolute right-[5%] top-[10%] opacity-[0.02] text-slate-900 pointer-events-none">
        <Quote className="w-80 h-80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit block">
              Customer Voices
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
              100% Trusted Reviews from Nisswa Neighbors
            </h2>
          </div>
          
          {/* Trust Score Header */}
          <div className="lg:col-span-4 flex items-center gap-4 bg-white p-4.5 rounded-2xl border border-slate-200/50 shadow-sm w-fit lg:ml-auto">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500 shrink-0">
              <Star className="w-6 h-6 fill-amber-500" />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-heading font-black text-xl text-primary leading-none">
                  {BUSINESS_DETAILS.rating.ratingValue}
                </span>
                <span className="text-slate-400 text-xs font-bold">/ 5.0 Stars</span>
              </div>
              <span className="text-slate-500 text-xs font-semibold block mt-0.5">
                {BUSINESS_DETAILS.rating.reviewCount} Verified Google Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Card Container */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-premium relative overflow-hidden min-h-[380px] sm:min-h-[320px] flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-2 h-full bg-accent" />
            
            <div className="space-y-6">
              
              {/* Stars & Details Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                
                <div className="space-y-1">
                  <div className="flex text-amber-400">
                    {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-amber-400" />
                    ))}
                  </div>
                  <h4 className="font-heading font-extrabold text-base text-primary tracking-wide">
                    "{reviews[activeIndex].title}"
                  </h4>
                </div>

                <div className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5 bg-slate-50 p-2 px-3 rounded-full border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Verified Nisswa Customer</span>
                </div>

              </div>

              {/* Review Text */}
              <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed italic">
                "{reviews[activeIndex].text}"
              </p>

            </div>

            {/* Reviewer Meta */}
            <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-heading font-extrabold text-base text-primary block leading-none">
                  {reviews[activeIndex].name}
                </span>
                <span className="text-slate-500 text-xs font-semibold mt-1 block">
                  {reviews[activeIndex].city} • {reviews[activeIndex].date}
                </span>
              </div>

              {/* Slide Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-11 h-11 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>

          {/* Bullet Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  activeIndex === idx ? "w-8 bg-accent" : "w-2 bg-slate-300"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
