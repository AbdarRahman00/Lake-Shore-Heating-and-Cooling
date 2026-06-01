'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { JsonLd, getFAQSchema } from '@/lib/schema';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'How much does a typical HVAC repair cost in the Brainerd Lakes Area?',
      answer: 'HVAC repair costs vary depending on the issue. Our diagnostics fee is a simple, flat-rate flat fee of $89, which covers the complete inspection by our NATE-certified technician. Simple fixes like replacing a capacitor, zone controller valve, or thermostat range from $150 to $350. Significant components like fan motors, blowers, or compressor parts can range from $500 to $1,200. We always provide upfront options and direct approvals before any work is performed.',
    },
    {
      question: 'When should I replace my furnace rather than repair it?',
      answer: 'We generally suggest replacing a furnace if it is over 15 to 20 years old and the repair cost exceeds 50% of the replacement cost. Older systems lose efficiency (ranging from 60% to 70% AFUE compared to our modern Lennox high-efficiency systems starting at 96% to 98% AFUE). Upgrading also qualifies you for flexible financing, manufacturer warranties, and central Minnesota utility rebates.',
    },
    {
      question: 'How long does a professional central air conditioning installation take?',
      answer: 'A standard residential AC swap-out or full installation is typically completed in a single day (usually between 6 to 8 hours). Our NATE-certified installation crew protects your floors, handles the refrigerant removal under EPA standards, mounts the outdoor condenser, swaps the indoor evaporator coil, and commissions the system for code-compliant peak efficiency. Custom ductless zoning systems might require an extra day depending on the number of zones.',
    },
    {
      question: 'What are the benefits of your HVAC Maintenance Membership plans?',
      answer: 'Our maintenance membership program includes two annual comfort tune-ups (spring AC clean & check, autumn furnace tune-up). Additional benefits include priority dispatch status, 15% discount on parts and repairs, lifetime diagnostics waiver on repair calls, and fully compliant warranty records required by manufacturers to protect your replacement systems.',
    },
    {
      question: 'Do you offer emergency 24/7 HVAC repairs in Nissan and Brainerd?',
      answer: 'Yes! We provide complete 24/7 heating and cooling emergency repair coverage throughout Nissan, Brainerd, Baxter, Crosslake, and the surrounding MN lakes communities. If your furnace goes out on a freezing sub-zero night or your AC stops on a hot summer weekend, our standby technicians are ready to dispatch immediately.',
    },
    {
      question: 'How does your flexible HVAC financing application program work?',
      answer: 'Our financing program is fully online, paperless, and incredibly fast. Pre-qualifying takes under 2 minutes and has zero impact on your credit score. We offer tailored terms ranging from 36 to 120 months with low interest rates, zero down options, and special 0% APR promotions. Once approved, we can schedule your system installation immediately.',
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-20 bg-white">
      
      {/* Dynamic SEO JSON-LD FAQ Schema injection */}
      <JsonLd data={getFAQSchema(faqs)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto block">
            Common Inquiries
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
            Frequently Asked Heating & Cooling Questions
          </h2>
          <p className="text-slate-500 text-base">
            Find answers to commonly asked questions about HVAC repairs, installation schedules, membership terms, and Nisswa area dispatch policies.
          </p>
        </div>

        {/* Accordion Wrapper */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className={cn(
                  "border rounded-2xl transition-all duration-300 overflow-hidden",
                  isOpen 
                    ? "bg-slate-50 border-slate-200 shadow-sm" 
                    : "bg-white border-slate-100 hover:border-slate-350 hover:bg-slate-50/50"
                )}
              >
                
                {/* Accordion Trigger */}
                <button
                  onClick={() => handleToggle(idx)}
                  type="button"
                  className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <HelpCircle className={cn("w-5.5 h-5.5 shrink-0 transition-colors", isOpen ? "text-accent" : "text-slate-400")} />
                    <span className="font-heading font-extrabold text-sm sm:text-base text-primary tracking-wide">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={cn("w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 transform", isOpen && "rotate-180")} />
                </button>

                {/* Accordion Content */}
                <div 
                  className={cn(
                    "transition-all duration-300 ease-in-out overflow-hidden",
                    isOpen ? "max-h-[300px] border-t border-slate-200/60" : "max-h-0 pointer-events-none"
                  )}
                >
                  <div className="p-6 text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                    {faq.answer}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Small trust footer */}
        <div className="mt-8 bg-slate-50 border border-slate-100 p-4.5 rounded-2xl flex items-center gap-3 justify-center text-xs text-slate-600">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Still have questions? Our Nisswa support line is open at <span className="font-bold text-slate-800">(218) 656-0177</span> for instant assistance.</span>
        </div>

      </div>
    </section>
  );
}
