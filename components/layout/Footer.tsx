'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Award, ShieldAlert, Star } from 'lucide-react';
import { BUSINESS_DETAILS } from '@/lib/schema';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Furnace Installation', href: '/heating' },
    { name: 'Furnace Repair & Maintenance', href: '/heating' },
    { name: 'AC Repair & Service', href: '/cooling' },
    { name: 'AC Installation & Replacement', href: '/cooling' },
    { name: 'Ductless Mini-Splits', href: '/ductless' },
    { name: 'Indoor Air Quality Systems', href: '/services' },
    { name: 'Boilers & Water Heaters', href: '/services' },
    { name: 'Commercial HVAC Programs', href: '/commercial' },
  ];

  const serviceAreas = [
    { name: 'Nisswa', href: '/service-areas/nisswa' },
    { name: 'Brainerd', href: '/service-areas/brainerd' },
    { name: 'Baxter', href: '/service-areas/baxter' },
    { name: 'Crosslake', href: '/service-areas/crosslake' },
    { name: 'Breezy Point', href: '/service-areas/breezy-point' },
    { name: 'Crosby', href: '/service-areas/crosby' },
    { name: 'Pequot Lakes', href: '/service-areas/pequot-lakes' },
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Our Family', href: '/about' },
    { name: 'Primary Services', href: '/services' },
    { name: 'Maintenance Plans', href: '/services#maintenance' },
    { name: 'Flexible Financing', href: '/financing' },
    { name: 'Service Locations', href: '/service-areas' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <footer className="bg-primary text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Logo & Legacy */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white">
                <span className="font-heading font-black text-xl">LS</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-base text-white tracking-tight leading-none">
                  LAKE SHORE
                </span>
                <span className="font-sans font-semibold text-[10px] text-accent tracking-widest leading-none mt-1">
                  HEATING & COOLING
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Trusted, family-owned HVAC experts providing premium heating and cooling systems throughout Nisswa, Brainerd, and the surrounding Minnesota Lakes region.
            </p>
            <div className="flex items-center gap-2 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80 w-fit">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-white">5.0 Google Rating</span>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="space-y-4">
            <h3 className="text-white font-heading font-bold text-base tracking-wide">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((svc) => (
                <li key={svc.name}>
                  <Link 
                    href={svc.href} 
                    className="hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-accent mr-2 transition-colors" />
                    <span>{svc.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links / Navigation */}
          <div className="space-y-4">
            <h3 className="text-white font-heading font-bold text-base tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-accent mr-2 transition-colors" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Operations */}
          <div className="space-y-4">
            <h3 className="text-white font-heading font-bold text-base tracking-wide">
              Our Nisswa Office
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <a 
                  href="https://maps.google.com/?q=7908+Co+Rd+78,+Nisswa,+MN+56468" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors"
                >
                  7908 Co Rd 78,<br />
                  Nisswa, MN 56468
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href={BUSINESS_DETAILS.phoneFormatted} className="hover:text-white transition-colors font-bold">
                  {BUSINESS_DETAILS.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-slate-200">Office Hours:</span>
                  <span className="text-slate-400 block text-xs">Mon - Fri: 7:00 AM - 6:00 PM</span>
                  <span className="text-red-500 font-bold block text-xs mt-0.5">24/7 Emergency Repairs</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Local SEO Service Areas Directory Bar */}
        <div className="py-6 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-accent shrink-0" />
            <span className="font-semibold text-slate-200">Brainerd Lakes Communities Served:</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            {serviceAreas.map((area) => (
              <Link 
                key={area.name} 
                href={area.href} 
                className="hover:text-white text-slate-400 font-semibold underline decoration-slate-800 underline-offset-4 hover:decoration-accent transition-all"
              >
                {area.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {currentYear} {BUSINESS_DETAILS.name}. All Rights Reserved.</span>
          </div>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span>•</span>
            <a 
              href={BUSINESS_DETAILS.sameAs[0]} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook Link</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
