'use client';

import React from 'react';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import ServicesGrid from '@/components/sections/ServicesGrid';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import FinancingSection from '@/components/sections/FinancingSection';
import Promotions from '@/components/sections/Promotions';
import ServiceAreaMap from '@/components/sections/ServiceAreaMap';
import Testimonials from '@/components/sections/Testimonials';
import EmergencyCTA from '@/components/sections/EmergencyCTA';
import AboutPreview from '@/components/sections/AboutPreview';
import FaqSection from '@/components/sections/FaqSection';
import { JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function Home() {
  const handleBookClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-booking-modal'));
    }
  };

  return (
    <>
      {/* Primary Local Business Schema Markup for SEO */}
      <JsonLd data={getLocalBusinessSchema()} />

      <article className="overflow-hidden">
        {/* Animated Hero Header */}
        <Hero onBookClick={handleBookClick} />

        {/* Credentials Trust Row */}
        <TrustBar />

        {/* Core Value Offerings Grid */}
        <ServicesGrid />

        {/* Brand Story Preview */}
        <AboutPreview />

        {/* Emergency Urgent Repair Banners */}
        <EmergencyCTA />

        {/* Quality Standards & Values List */}
        <WhyChooseUs />

        {/* Cost Savings Coupon Promotions */}
        <Promotions onBookClick={handleBookClick} />

        {/* Loan Calculator & Finance Terms */}
        <FinancingSection />

        {/* Crow Wing Interactive Service Map */}
        <ServiceAreaMap />

        {/* Local Verified Testimonial Carousels */}
        <Testimonials />

        {/* SEO Structured FAQ Accordion */}
        <FaqSection />
      </article>
    </>
  );
}
