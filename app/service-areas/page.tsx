'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, ShieldCheck, ChevronRight, Phone, Calendar } from 'lucide-react';
import { getMockDispatchTime } from '@/lib/utils';
import { BUSINESS_DETAILS, JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function ServiceAreasPage() {
  const handleBookClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  };

  const serviceAreas = [
    { name: 'Nisswa', slug: 'nisswa', zip: '56468', scope: 'Nisswa HQ Operations & Service Dispatch Hub' },
    { name: 'Brainerd', slug: 'brainerd', zip: '56401', scope: 'Primary Brainerd residential & commercial service dispatch' },
    { name: 'Baxter', slug: 'baxter', zip: '56425', scope: 'Baxter retail corridors and neighborhood furnace repairs' },
    { name: 'Crosslake', slug: 'crosslake', zip: '56442', scope: 'Crosslake cabin seasonal tune-ups & emergency diagnostics' },
    { name: 'Breezy Point', slug: 'breezy-point', zip: '56472', scope: 'Breezy Point residential comfort memberships & ductless mini splits' },
    { name: 'Crosby', slug: 'crosby', zip: '56441', scope: 'Crosby mining-legacy residential gas piping & AC replacement swaps' },
    { name: 'Pequot Lakes', slug: 'pequot-lakes', zip: '56472', scope: 'Pequot Lakes high-efficiency heating systems & IAQ uv filters' },
  ];

  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />

      <div className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto block">
              Service Boundary
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-primary tracking-tight">
              Our Central Minnesota Service Areas
            </h1>
            <p className="text-slate-500 text-sm sm:text-base">
              Providing NATE-certified residential & commercial HVAC services across Crow Wing and Cass Counties. Select your city to view customized local dispatch details.
            </p>
          </div>

          {/* Directory list of cities */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceAreas.map((area) => (
              <div 
                key={area.name}
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-accent border border-blue-100 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-base text-primary">{area.name}, MN</h3>
                      <span className="text-slate-455 text-[10px] font-bold block">Zip Area: {area.zip}</span>
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed font-semibold">{area.scope}</p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center gap-4 text-xs font-bold">
                  <span className="text-slate-400 font-semibold block text-[10px]">
                    Est. Dispatch: {getMockDispatchTime(area.name)}
                  </span>
                  
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="text-slate-800 hover:text-accent flex items-center gap-1 group transition-all"
                  >
                    <span>SEO City Page</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5" />
                  </Link>
                </div>

              </div>
            ))}
          </div>

          {/* Emergency dispatch box */}
          <div className="bg-primary text-slate-350 p-8 rounded-3xl relative overflow-hidden shadow-xl text-center max-w-4xl mx-auto space-y-6">
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-blue-900/20 rounded-full blur-2xl" />
            
            <div className="space-y-3 relative z-10 max-w-xl mx-auto">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block">24/7 Coverage</span>
              <h3 className="font-heading font-black text-2xl text-white tracking-tight">Need Immediate Emergency Dispatch?</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                If you are located inside any of our listed communities and require urgent standby HVAC repair, do not book online. Contact our emergency dispatcher directly.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2 relative z-10">
              <a
                href={BUSINESS_DETAILS.phoneFormatted}
                className="bg-cta hover:bg-red-700 text-white font-heading font-black text-lg py-3.5 px-8 rounded-xl shadow-lg transition-all"
              >
                <span>Call (218) 656-0177</span>
              </a>
              <button
                onClick={handleBookClick}
                className="bg-slate-900 border border-slate-850 text-white font-bold py-3.5 px-6 rounded-xl text-xs transition-all cursor-pointer"
              >
                Schedule Standard Booking
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
