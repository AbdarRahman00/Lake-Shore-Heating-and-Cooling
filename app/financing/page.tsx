'use client';

import React, { useState } from 'react';
import { Percent, Wallet, BadgePercent, CheckCircle, Calculator, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function FinancingPage() {
  const [projectCost, setProjectCost] = useState(10500);
  const [term, setTerm] = useState(60);
  const apr = 8.99;

  // Application form states
  const [appData, setAppData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    income: '',
    projectType: 'Full System Swap',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAppData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!appData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!appData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!appData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(appData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!appData.income.trim()) {
      newErrors.income = 'Estimated annual income is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };

  const calculatePayment = () => {
    const r = apr / 100 / 12;
    const n = term;
    const p = projectCost;
    
    if (r === 0) return p / n;
    
    const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(monthly);
  };

  const terms = [
    { title: 'Special 0% APR Plan', desc: '12 Months interest-free financing with complete amortization on qualified Lennox systems.' },
    { title: 'Standard Low-Interest Repayment', desc: 'Spread your investments across 36, 60, or 120 months with competitive fixed rates as low as 7.99%.' },
    { title: 'Commercial Leasing Options', desc: 'Customized operating leases tailored for business owners to protect operating budgets.' },
  ];

  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />

      <div className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto block">
              Budget Support
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-primary tracking-tight">
              Flexible HVAC Financing & System Payments
            </h1>
            <p className="text-slate-500 text-sm sm:text-base">
              Ensure comfort is never delayed. Explore zero upfront payments, interest-free term promotions, and complete our rapid paperless pre-qualification application.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
            
            {/* Left: Term programs & Interactive Calculator */}
            <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
              
              {/* Program options */}
              <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm space-y-6">
                <h3 className="font-heading font-extrabold text-xl text-primary border-b border-slate-100 pb-3 flex items-center gap-2">
                  <Percent className="w-5 h-5 text-accent" />
                  <span>Available Loan Programs</span>
                </h3>

                <div className="space-y-4">
                  {terms.map((t, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center shrink-0 mt-0.5 font-black text-sm">
                        {idx + 1}
                      </div>
                      <div className="text-xs">
                        <span className="font-bold text-slate-800 block text-sm">{t.title}</span>
                        <p className="text-slate-500 mt-1 block leading-relaxed">{t.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Widget */}
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-lg space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-full blur-xl" />

                <div className="flex items-center gap-2 text-accent border-b border-slate-800 pb-4">
                  <Calculator className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Repayment Estimator Widget</span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-wider">Estimated Project Size</label>
                    <span className="text-white font-heading font-black text-2xl">{formatCurrency(projectCost)}</span>
                  </div>
                  <input
                    type="range"
                    min="2000"
                    max="25000"
                    step="500"
                    value={projectCost}
                    onChange={(e) => setProjectCost(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2">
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

                <div className="bg-slate-950/60 border border-slate-800/80 p-5 rounded-2xl text-center space-y-1">
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest block">Estimated Cost</span>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-heading font-black text-white tracking-tight">
                      {formatCurrency(calculatePayment())}
                    </span>
                    <span className="text-slate-450 text-xs font-bold">/ month*</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Embedded Prequalification intake form */}
            <div className="lg:col-span-6 bg-white border border-slate-100 p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              
              {isSuccess ? (
                <div className="text-center py-20 space-y-6 my-auto">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-black text-2xl text-slate-900">Pre-Qualification Sent!</h3>
                    <p className="text-slate-550 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                      Excellent work, <span className="font-bold text-slate-800">{appData.firstName}</span>. Your comfort pre-qualification package has been sent securely. Our certified financial counselor will call you in under 15 minutes.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-xl transition-all cursor-pointer text-xs"
                  >
                    Close & Reset
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-5">
                  <div className="border-b border-slate-100 pb-4 mb-2 flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-accent animate-bounce" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Rapid Online Pre-Qualification</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* First name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={appData.firstName}
                        onChange={handleInputChange}
                        placeholder="John"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                          errors.firstName 
                            ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                            : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                        )}
                      />
                      {errors.firstName && <p className="text-xs font-semibold text-red-650">{errors.firstName}</p>}
                    </div>

                    {/* Last name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={appData.lastName}
                        onChange={handleInputChange}
                        placeholder="Doe"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                          errors.lastName 
                            ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                            : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                        )}
                      />
                      {errors.lastName && <p className="text-xs font-semibold text-red-650">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={appData.phone}
                        onChange={handleInputChange}
                        placeholder="(218) 555-0199"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                          errors.phone 
                            ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                            : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                        )}
                      />
                      {errors.phone && <p className="text-xs font-semibold text-red-600">{errors.phone}</p>}
                    </div>

                    {/* Annual Income */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Est. Annual Income</label>
                      <input
                        type="text"
                        name="income"
                        value={appData.income}
                        onChange={handleInputChange}
                        placeholder="$65,000"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                          errors.income 
                            ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                            : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                        )}
                      />
                      {errors.income && <p className="text-xs font-semibold text-red-600">{errors.income}</p>}
                    </div>
                  </div>

                  {/* Project Type */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Requested HVAC Project</label>
                    <div className="relative">
                      <select
                        name="projectType"
                        value={appData.projectType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold focus:outline-none focus:border-accent focus:ring-2 focus:ring-blue-100 transition-all appearance-none cursor-pointer"
                      >
                        <option value="Full System Swap">Full Furnace & AC System Swap</option>
                        <option value="Furnace Only">Furnace Installation Only</option>
                        <option value="AC Only">AC Condenser Installation Only</option>
                        <option value="Ductless Mini Split">Ductless Mini Split System</option>
                        <option value="Commercial HVAC">Commercial Package Upgrades</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-bold">▼</div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-cta hover:bg-red-700 disabled:bg-slate-400 text-white font-bold py-4 rounded-2xl shadow-lg transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending Secured Application...</span>
                      </>
                    ) : (
                      <span>Apply For Pre-Qualification</span>
                    )}
                  </button>

                  <div className="text-[10px] text-slate-500 text-center flex items-center gap-1.5 justify-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Secure 256-bit encrypted credit pre-qualification form.</span>
                  </div>

                </form>
              )}

            </div>

          </div>

        </div>
      </div>
    </>
  );
}
