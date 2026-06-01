'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Percent, BadgePercent, Calendar, Wallet, CheckCircle, Calculator } from 'lucide-react';
import { formatCurrency, cn } from '@/lib/utils';

export default function FinancingSection() {
  const [projectCost, setProjectCost] = useState(8500);
  const [term, setTerm] = useState(60); // 60 months
  const apr = 8.99; // standard hvac loan apr

  // Monthly payment calculation using basic loan formula
  const calculatePayment = () => {
    const r = apr / 100 / 12;
    const n = term;
    const p = projectCost;
    
    if (r === 0) return p / n;
    
    const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(monthly);
  };

  const benefits = [
    'Zero money down options',
    'Low monthly payment terms',
    'Special 0% APR promotional programs',
    'No prepayment penalties',
    'Fast paperless online credit approval',
    'Utility rebate maximization assistance',
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background radial effects */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute -top-[30%] -right-[10%] w-96 h-96 rounded-full bg-blue-600/30 blur-[100px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-80 h-80 rounded-full bg-blue-700/20 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text details */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-950 border border-blue-900 px-3 py-1 rounded-full w-fit mx-auto lg:mx-0 block">
                Financing Solutions
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                Flexible Financing to Keep Your Home Comfortable
              </h2>
              <p className="text-slate-400 text-base sm:text-lg">
                Replacing a heating and cooling system is a significant investment. We offer customized payment programs that spread out the cost over low-interest monthly installments.
              </p>
            </div>

            {/* Bullet points */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-slate-300 text-sm font-semibold max-w-xl mx-auto lg:mx-0">
              {benefits.map((ben) => (
                <li key={ben} className="flex items-start gap-2.5 justify-start">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-left">{ben}</span>
                </li>
              ))}
            </ul>

            {/* Action */}
            <div className="pt-2">
              <Link
                href="/financing"
                className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-red-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-red-950/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Wallet className="w-5 h-5" />
                <span>Apply for Financing</span>
              </Link>
            </div>
          </div>

          {/* Interactive Calculator Widget */}
          <div className="lg:col-span-6 flex items-center justify-center">
            
            <div className="glass-card-dark w-full max-w-md p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl relative">
              <div className="flex items-center gap-2 text-accent border-b border-slate-800/80 pb-4">
                <Calculator className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Payment Estimate Calculator</span>
              </div>

              {/* PROJECT COST INPUT */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estimated Project Cost</label>
                  <span className="text-white font-heading font-black text-2xl">{formatCurrency(projectCost)}</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="25000"
                  step="500"
                  value={projectCost}
                  onChange={(e) => setProjectCost(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-accent"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <span>Min: $2,000</span>
                  <span>Max: $25,000</span>
                </div>
              </div>

              {/* LOAN TERM OPTIONS */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Loan Repayment Term</label>
                <div className="grid grid-cols-3 gap-2">
                  {[36, 60, 120].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTerm(t)}
                      className={cn(
                        "py-3 rounded-xl text-xs font-bold transition-all border cursor-pointer",
                        term === t
                          ? "bg-accent border-accent text-white shadow-md shadow-blue-900/30"
                          : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400"
                      )}
                    >
                      {t} Months<br />
                      <span className="text-[10px] opacity-75 font-medium">({t / 12} Yrs)</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* RESULT DISPLAY */}
              <div className="bg-slate-950/60 border border-slate-800/80 p-6 rounded-2xl text-center space-y-2">
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest block">Estimated Payment</span>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl sm:text-5xl font-heading font-black text-white tracking-tight leading-none">
                    {formatCurrency(calculatePayment())}
                  </span>
                  <span className="text-slate-400 text-xs font-bold">/ month*</span>
                </div>
                <span className="text-slate-600 block text-[9px] font-medium leading-none pt-1">
                  *Calculated at {apr}% APR. Subject to credit validation.
                </span>
              </div>

              {/* Small disclaimer footer */}
              <div className="text-[10px] text-slate-500 text-center leading-relaxed">
                Applying is completely free and will NOT impact your credit score pre-qualification validation.
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
