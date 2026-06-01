'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Calendar, Menu, X, Flame, Snowflake, ShieldCheck, ChevronDown, Wind, Compass, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and dropdowns on route changes
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
    setIsMobileServicesOpen(false);
  }, [pathname]);

  const serviceSublinks = [
    { name: 'All HVAC Services', href: '/services', desc: 'Residential & commercial comfort services', icon: Award },
    { name: 'Heating Systems', href: '/heating', desc: 'Furnace installation, repairs & maintenance', icon: Flame, colorClass: 'text-red-500 bg-red-50/50' },
    { name: 'Cooling Systems', href: '/cooling', desc: 'AC repairs, efficiency replacements & tune-ups', icon: Snowflake, colorClass: 'text-blue-500 bg-blue-50/50' },
    { name: 'Ductless Mini Splits', href: '/ductless', desc: 'Zoned heating & cooling for any space', icon: Wind, colorClass: 'text-indigo-500 bg-indigo-50/50' },
    { name: 'Commercial HVAC', desc: 'RTU replacements & commercial service plans', href: '/commercial', icon: Compass, colorClass: 'text-amber-500 bg-amber-50/50' },
  ];

  const mainLinks = [
    { name: 'Home', href: '/' },
    { name: 'Financing', href: '/financing' },
    { name: 'Service Areas', href: '/service-areas' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled 
            ? 'glass-nav py-3 shadow-premium' 
            : 'bg-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white shadow-md transform group-hover:scale-105 transition-transform duration-200">
                <span className="font-heading font-black text-xl tracking-tight">LS</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-lg text-primary tracking-tight leading-none group-hover:text-secondary transition-colors">
                  LAKE SHORE
                </span>
                <span className="font-sans font-semibold text-xs text-accent tracking-widest leading-none mt-1">
                  HEATING & COOLING
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              
              {/* Home */}
              <Link
                href="/"
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-slate-100',
                  pathname === '/' ? 'text-accent bg-blue-50/50' : 'text-slate-700 hover:text-primary'
                )}
              >
                Home
              </Link>

              {/* SERVICES DROPDOWN CONTAINER */}
              <div 
                className="relative"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1 hover:bg-slate-100 cursor-pointer',
                    pathname.startsWith('/services') || ['/heating', '/cooling', '/ductless', '/commercial'].includes(pathname)
                      ? 'text-accent bg-blue-50/50'
                      : 'text-slate-700 hover:text-primary'
                  )}
                >
                  <span>Services</span>
                  <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", isDropdownOpen && "rotate-180")} />
                </button>

                {/* Dropdown Menu Card */}
                <div
                  className={cn(
                    'absolute top-full left-1/2 -translate-x-1/2 mt-1 w-80 bg-white border border-slate-100 rounded-2xl shadow-premium-lg p-3 space-y-1 transition-all duration-200 transform origin-top',
                    isDropdownOpen
                      ? 'opacity-100 scale-100 pointer-events-auto'
                      : 'opacity-0 scale-95 pointer-events-none'
                  )}
                >
                  {serviceSublinks.map((sublink) => {
                    const SubIcon = sublink.icon;
                    return (
                      <Link
                        key={sublink.href}
                        href={sublink.href}
                        className={cn(
                          'flex items-start gap-3 p-2.5 rounded-xl transition-all duration-150 hover:bg-slate-50 group/item',
                          pathname === sublink.href ? 'bg-blue-50/40 text-accent' : 'text-slate-750'
                        )}
                      >
                        <div className={cn(
                          "w-8.5 h-8.5 rounded-lg border flex items-center justify-center shrink-0 text-slate-500 border-slate-100 bg-slate-50 group-hover/item:border-blue-100 group-hover/item:bg-blue-50/40 group-hover/item:text-accent transition-all",
                          pathname === sublink.href && "border-blue-100 bg-blue-50/40 text-accent"
                        )}>
                          <SubIcon className="w-4.5 h-4.5" />
                        </div>
                        <div className="text-left">
                          <span className="text-xs font-bold block text-slate-800 group-hover/item:text-accent transition-colors">
                            {sublink.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-semibold leading-none mt-0.5">
                            {sublink.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Remaining links */}
              {mainLinks.slice(1).map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-slate-100',
                      isActive
                        ? 'text-accent bg-blue-50/50'
                        : 'text-slate-700 hover:text-primary'
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTAs */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href="tel:+12186560177"
                className="flex items-center space-x-2 text-slate-700 hover:text-accent font-semibold text-sm transition-colors py-2 px-3 rounded-lg hover:bg-slate-100"
              >
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-accent">
                  <Phone className="w-4 h-4" />
                </div>
                <span>(218) 656-0177</span>
              </a>
              <button
                onClick={onBookClick}
                className="inline-flex items-center justify-center bg-cta hover:bg-red-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Service</span>
              </button>
            </div>

            {/* Mobile Drawer Trigger */}
            <div className="lg:hidden flex items-center space-x-2">
              <a
                href="tel:+12186560177"
                className="w-10 h-10 rounded-xl bg-blue-50 text-accent flex items-center justify-center sm:hidden"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed top-0 bottom-0 right-0 w-80 max-w-full bg-white z-50 lg:hidden shadow-2xl transition-transform duration-300 ease-out transform',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white">
                <span className="font-heading font-black text-sm">LS</span>
              </div>
              <span className="font-heading font-extrabold text-sm text-primary tracking-tight">
                LAKE SHORE
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <nav className="flex flex-col space-y-1">
              
              {/* Home */}
              <Link
                href="/"
                className={cn(
                  'px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3',
                  pathname === '/' ? 'text-accent bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
                )}
              >
                <span>Home</span>
              </Link>

              {/* SERVICES COLLAPSIBLE HEADER */}
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  className="w-full px-4 py-3 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown className={cn("w-4.5 h-4.5 text-slate-400 transition-transform duration-200", isMobileServicesOpen && "rotate-180")} />
                </button>

                {/* Sublinks container */}
                <div className={cn(
                  "overflow-hidden transition-all duration-300 pl-4 space-y-1 border-l border-slate-100 ml-6",
                  isMobileServicesOpen ? "max-h-[300px] py-1" : "max-h-0"
                )}>
                  {serviceSublinks.map((sublink) => {
                    const SubIcon = sublink.icon;
                    return (
                      <Link
                        key={sublink.href}
                        href={sublink.href}
                        className={cn(
                          'flex items-center gap-3 py-2 px-3 rounded-lg text-xs font-bold transition-all hover:bg-slate-50',
                          pathname === sublink.href ? 'text-accent bg-blue-50/50' : 'text-slate-600'
                        )}
                      >
                        <SubIcon className="w-4 h-4 shrink-0 opacity-75" />
                        <span>{sublink.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Remaining links */}
              {mainLinks.slice(1).map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3',
                      isActive
                        ? 'text-accent bg-blue-50'
                        : 'text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
            <div className="flex items-center gap-3 text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-100 shadow-sm font-semibold">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>NATE-Certified & Family Owned MN Contractor</span>
            </div>
            <a
              href="tel:+12186560177"
              className="flex items-center justify-center space-x-3 w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-all shadow-md"
            >
              <Phone className="w-5 h-5 text-accent" />
              <span>Call (218) 656-0177</span>
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                onBookClick();
              }}
              className="flex items-center justify-center space-x-3 w-full bg-cta hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-md cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              <span>Schedule Service</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
