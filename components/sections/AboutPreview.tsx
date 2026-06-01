'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ChevronRight, Award, ShieldAlert, Star } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Frame */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center">
            
            {/* Ambient Background Light */}
            <div className="absolute w-[80%] h-[80%] bg-blue-100/50 rounded-full blur-[60px]" />
            
            {/* Frame Content */}
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl relative z-10 space-y-6 shadow-premium max-w-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white font-black font-heading text-lg">
                20+
              </div>
              <h3 className="font-heading font-extrabold text-xl text-primary leading-tight">Serving Brainerd Lakes Region Since 2006</h3>
              <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                What started as a single dispatch truck has grown into Nisswa's leading family comfort service. We remain true to our values: expert technical skills and friendly local care.
              </p>
              
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-amber-400 text-amber-455 shrink-0" />
                ))}
              </div>
            </div>

          </div>

          {/* Right Text Details */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto lg:mx-0 block">
              Our Legacy
            </span>
            
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-none">
              Family-Owned Comfort Experts Who Care About Your Home
            </h2>
            
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              At Lake Shore Heating & Cooling, we treat your household comforts like our own. As a family-owned and operated local business, we know that reliable HVAC performance isn't just about equipment—it's about ensuring your family remains safe, cozy, and perfectly comfortable all year long.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-4">
              <div className="flex gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-sm">
                <Heart className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">Family Dedicated Service</span>
                  <span className="text-slate-500 mt-0.5 block">Direct accessibility to ownership oversight.</span>
                </div>
              </div>

              <div className="flex gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-sm">
                <Award className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">NATE Expert Craftsmanship</span>
                  <span className="text-slate-500 mt-0.5 block">Highest operational standards in Minnesota.</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-center lg:justify-start">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-2xl shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Read Our Family Story</span>
                <ChevronRight className="w-4.5 h-4.5" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
