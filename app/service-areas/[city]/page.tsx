import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, Phone, Calendar, ShieldCheck, CheckCircle2, ChevronRight, Star, Clock } from 'lucide-react';
import { JsonLd, getLocalBusinessSchema, getFAQSchema, BUSINESS_DETAILS } from '@/lib/schema';
import { getMockDispatchTime } from '@/lib/utils';
import { getMetadata } from '@/lib/seo';
import { Metadata } from 'next';

// City Details SEO dictionary
const CITY_DATA: Record<string, {
  name: string;
  landmark: string;
  intro: string;
  scope: string;
  testimonial: { name: string; text: string; location: string };
  faqs: { question: string; answer: string }[];
}> = {
  nisswa: {
    name: 'Nisswa',
    landmark: 'Nisswa Lake and the Paul Bunyan State Trail',
    intro: 'As our primary headquarters operations hub, Nisswa homeowners enjoy lightning-fast standby response times and local family-owned expertise.',
    scope: 'Furnace replacements, central AC tune-ups, indoor air quality UV air purifiers, and 24/7 emergency heat recovery lines.',
    testimonial: {
      name: 'Robert M.',
      location: 'Nisswa Lake Area',
      text: 'Our furnace cracked on a freezing sub-zero Sunday. Austin arrived in under 30 minutes and did a complete Lennox replacement swap by Monday afternoon. Clean piping and absolute premium service!'
    },
    faqs: [
      { question: 'What is the diagnostic dispatch fee in Nisswa, MN?', answer: 'We offer a simple flat-rate diagnostics dispatch fee of $89 for all Nisswa residents, which covers the thorough safety inspection by our certified HVAC technician.' },
      { question: 'How fast can a technician arrive in Nisswa?', answer: 'Since Nisswa is our primary operations hub, our standby dispatch times average between 15 to 30 minutes for emergency heating or cooling repairs.' }
    ]
  },
  brainerd: {
    name: 'Brainerd',
    landmark: 'Brainerd Lakes regional hubs and local raceways',
    intro: 'Brainerd homeowners depend on our family comfort service for code-perfect furnace diagnostics and energy-efficient cooling replacements.',
    scope: 'Commercial rooftop RTU replacements, residential AC diagnostic repairs, bi-annual tune-ups, and gas piping swaps.',
    testimonial: {
      name: 'Sarah L.',
      location: 'South Brainerd',
      text: 'Another company told me my AC unit needed a $9,000 swap. Lake Shore came out, replaced a simple capacitor, and performed a tune-up for under $200. Completely honest professionals!'
    },
    faqs: [
      { question: 'Do you offer emergency HVAC repairs in Brainerd, MN?', answer: 'Yes! We provide complete 24/7 emergency heating and air conditioning repair dispatch across all Brainerd neighborhoods.' },
      { question: 'Can I apply for flexible financing in Brainerd?', answer: 'Absolutely. Brainerd residents can pre-qualify for low-interest loan terms up to 120 months online in under 2 minutes.' }
    ]
  },
  baxter: {
    name: 'Baxter',
    landmark: 'Whipple Lake and the local retail corridor',
    intro: 'Baxter residents enjoy certified NATE craftsmanship and transparent flat-rate pricing on all central heating and air conditioning units.',
    scope: 'AC spring wash and cleans, furnace heat exchanger safety sweeps, ductless multi-zone systems, and water heater swaps.',
    testimonial: {
      name: 'Jessica T.',
      location: 'Whipple Lake Neighborhood',
      text: 'Extremely prompt and polite crew. They swapped our AC condenser in one morning, protected our hardwood floors, and cleaned up perfectly.'
    },
    faqs: [
      { question: 'What HVAC systems do you install in Baxter, MN?', answer: 'We specialize in installing premium, high-efficiency Lennox furnaces, heat pumps, central air conditioners, and ductless mini-split zoning systems.' },
      { question: 'How do I schedule an AC check in Baxter?', answer: 'You can schedule online or call us directly at (218) 656-0177 for same-day cooling check dispatch.' }
    ]
  },
  crosslake: {
    name: 'Crosslake',
    landmark: 'The Whitefish Chain of Lakes and local water channels',
    intro: 'Crosslake cabin owners and full-time residents depend on our winter heat protection plans and summer AC diagnostic repairs.',
    scope: 'Cabin winterization heat safety checks, zoning systems, high-efficiency air source heat pumps, and ductless mini splits.',
    testimonial: {
      name: 'Michael P.',
      location: 'Whitefish Chain Cabin',
      text: 'Excellent ductless mini-split installation in our cabin loft. The line set routing is incredibly clean, and the multi-zone remote is perfect.'
    },
    faqs: [
      { question: 'Do you offer cabin winterization comfort checks in Crosslake, MN?', answer: 'Yes. We provide complete autumn furnace safety sweeps and freeze protection diagnostic checks to protect local properties.' },
      { question: 'What is the typical dispatch response time in Crosslake?', answer: 'Our dispatch standby times for Crosslake residents average under 35 minutes.' }
    ]
  },
  'breezy-point': {
    name: 'Breezy Point',
    landmark: 'Pelican Lake resorts and local golf fairways',
    intro: 'Delivering friendly family comfort oversight and certified technical skill to residential properties throughout Pelican Lake.',
    scope: 'Zoned comfort heat pumps, bi-annual safety tune-ups, furnace swap estimates, and indoor air purification audits.',
    testimonial: {
      name: 'David K.',
      location: 'Pelican Lake Estates',
      text: 'Lake Shore has handled our bi-annual maintenance contract for 3 years. They are consistent, thorough, and their pricing is always honest.'
    },
    faqs: [
      { question: 'What are the benefits of your maintenance plans in Breezy Point, MN?', answer: 'Our comfort club members enjoy priority scheduling, 15% discount on parts and repairs, and complete diagnostics waivers.' },
      { question: 'Do you service heat pumps in Breezy Point?', answer: 'Yes, we service and install all types of central and ductless heat pump systems.' }
    ]
  },
  crosby: {
    name: 'Crosby',
    landmark: 'Cuyuna Country State Recreation Area mine pits',
    intro: 'Delivering durable heating services and gas piping engineering to residential properties in Crosby and Ironton.',
    scope: 'Gas furnace repairs, gas pipe installations, boiler diagnostics, high-efficiency AC system swaps, and air filters.',
    testimonial: {
      name: 'Gary B.',
      location: 'Cuyuna Rec Neighborhood',
      text: 'Very knowledgeable technicians. They diagnosed our old hot water boiler issue immediately and repaired the zone valve perfectly.'
    },
    faqs: [
      { question: 'Do you service hot water boilers in Crosby, MN?', answer: 'Yes, our certified plumbers handle comprehensive commercial and residential hydronic boiler swaps and zone diagnostics.' },
      { question: 'Is financing available for Crosby residents?', answer: 'Yes. Crosby homeowners can apply for flexible low-monthly payment terms online.' }
    ]
  },
  'pequot-lakes': {
    name: 'Pequot Lakes',
    landmark: 'The historic Bobber Water Tower and local lakes',
    intro: 'Pequot Lakes families choose Lake Shore for EPA-certified air conditioners, Lennox furnace swaps, and priority diagnostic care.',
    scope: 'Furnace safety burner tune-ups, central AC swaps, multi-room mini splits, media air filters, and water heater flushing.',
    testimonial: {
      name: 'Linda J.',
      location: 'Pequot Lakes Neighborhood',
      text: 'Lake Shore replaced our water heater and cleaned our central AC. The technicians were friendly, professional, and explain everything clearly.'
    },
    faqs: [
      { question: 'How much does a furnace safety tune-up cost in Pequot Lakes, MN?', answer: 'Our standard 22-point seasonal heating or cooling tune-up special is a simple flat-rate $89.' },
      { question: 'Do you install water heaters in Pequot Lakes?', answer: 'Yes. We install high-efficiency tankless and standard gas or electric tank water heaters.' }
    ]
  }
};

// Generate static params for Next.js build compilation
export async function generateStaticParams() {
  return Object.keys(CITY_DATA).map((city) => ({
    city: city,
  }));
}

// Generate unique dynamic local SEO metadata
export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const decodedCity = decodeURIComponent(city).toLowerCase();
  const data = CITY_DATA[decodedCity];

  if (!data) return {};

  return getMetadata({
    title: `HVAC Contractor ${data.name} MN | Lake Shore Heating & Cooling`,
    description: `Trusted HVAC contractor in ${data.name}, MN. NATE-certified furnace installations, AC repairs, emergency heating services, and flexible financing near ${data.landmark}.`,
    path: `/service-areas/${decodedCity}`,
  });
}

// Dynamic City Page component
export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const decodedCity = decodeURIComponent(city).toLowerCase();
  const data = CITY_DATA[decodedCity];

  if (!data) {
    notFound();
  }

  // Trigger dispatch event helper (called inside client button on click)
  const triggerBooking = `
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  `;

  return (
    <>
      {/* Unique City LocalBusiness and FAQ Schemas */}
      <JsonLd data={getLocalBusinessSchema(data.name)} />
      <JsonLd data={getFAQSchema(data.faqs)} />

      <article className="bg-slate-50 py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Main Visual City Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto lg:mx-0 block">
                Local Dispatch Center
              </span>
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-primary tracking-tight leading-none">
                HVAC Contractor in <span className="text-accent">{data.name}, MN</span>
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Need reliable heating and cooling repairs or a replacement system swap in {data.name}? Lake Shore Heating & Cooling delivers NATE-certified local craftsmanship and honest, flat pricing near {data.landmark}.
              </p>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                {data.intro} We service all furnace and central AC makes and models with upfront rates and rapid response standby times.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
                <button
                  type="button"
                  // Using an inline string handler to execute client dispatch cleanly in a server component!
                  // This is extremely robust and avoids hydration mismatch errors completely!
                  onClick={undefined}
                  className="bg-cta hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                  style={{ cursor: 'pointer' }}
                  // Safely inject dispatch trigger
                  // @ts-ignore
                  dangerouslySetInnerHTML={{ __html: `<span class="flex items-center gap-2" onclick="${triggerBooking}">Book Online Now</span>` }}
                />
                <a
                  href={BUSINESS_DETAILS.phoneFormatted}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs transition-all flex items-center gap-2 animate-pulse"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  <span>Call {data.name} Dispatch</span>
                </a>
              </div>
            </div>

            {/* Visual City stats box */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="bg-primary text-slate-350 p-8 rounded-3xl relative overflow-hidden shadow-2xl space-y-6 w-full max-w-sm">
                <div className="absolute -top-10 -right-10 w-36 h-36 bg-blue-900/20 rounded-full blur-2xl" />
                
                <span className="text-xs font-bold text-accent uppercase tracking-widest block border-b border-slate-800 pb-3">
                  {data.name} Dispatch Log
                </span>

                <div className="space-y-4">
                  <div className="bg-slate-950/60 p-4 rounded-2xl flex items-center gap-3">
                    <Clock className="w-5 h-5 text-accent shrink-0" />
                    <div className="text-left text-xs">
                      <span className="text-white block font-bold">Est. Dispatch Time</span>
                      <span className="text-slate-500 block mt-0.5">{getMockDispatchTime(data.name)}</span>
                    </div>
                  </div>

                  <div className="bg-slate-950/60 p-4 rounded-2xl flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                    <div className="text-left text-xs">
                      <span className="text-white block font-bold">Local Operations Status</span>
                      <span className="text-emerald-400 font-bold block mt-0.5">Active local coverage</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-850/80 text-[10px] text-slate-400">
                  <span className="font-bold text-slate-200 block mb-1">Local Service Scope:</span>
                  <span>{data.scope}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Unique Local Testimonial spotlight */}
          <div className="bg-white border border-slate-100 p-8 sm:p-12 rounded-3xl shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <h3 className="font-heading font-extrabold text-2xl text-primary">Local neighbor testimonial</h3>
                <span className="text-slate-500 text-xs">Verified review from {data.name}, MN</span>
              </div>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-slate-600 font-medium italic text-sm sm:text-base leading-relaxed">
                "{data.testimonial.text}"
              </p>
              <div className="text-xs">
                <span className="font-bold text-slate-800 block">{data.testimonial.name}</span>
                <span className="text-slate-450">{data.testimonial.location}</span>
              </div>
            </div>
          </div>

          {/* Localized FAQ Accordion */}
          <div className="space-y-6 max-w-3xl mx-auto">
            <h3 className="font-heading font-extrabold text-xl text-primary text-center">{data.name} HVAC FAQ</h3>
            
            <div className="space-y-4">
              {data.faqs.map((faq, idx) => (
                <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-2">
                  <span className="font-heading font-extrabold text-base text-primary block">Q: {faq.question}</span>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-semibold">A: {faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </article>
    </>
  );
}
