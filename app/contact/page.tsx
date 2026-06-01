'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BUSINESS_DETAILS, JsonLd, getLocalBusinessSchema } from '@/lib/schema';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Your name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message content is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: 'General Inquiry',
        message: '',
      });
    }
  };

  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />

      <div className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Title */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mx-auto block">
              Contact Center
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-primary tracking-tight">
              Get In Touch With Lake Shore Comfort Team
            </h1>
            <p className="text-slate-500 text-sm sm:text-base">
              Have a comfort question or need immediate emergency service? Reach out to our Nisswa operations office. We're ready to assist.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 bg-primary text-slate-350 p-8 rounded-3xl flex flex-col justify-between shadow-xl relative overflow-hidden">
              <div className="absolute -top-[10%] -right-[10%] w-52 h-52 bg-blue-900/20 rounded-full blur-[80px] pointer-events-none" />

              <div className="space-y-8 relative z-10">
                <div className="space-y-3">
                  <h3 className="font-heading font-black text-2xl text-white">Nisswa HQ Operations</h3>
                  <p className="text-slate-400 text-xs">Family owned and operated since 2006, delivering reliable local craftsmanship.</p>
                </div>

                <ul className="space-y-6 text-sm">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-accent flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Office Address:</span>
                      <a 
                        href="https://maps.google.com/?q=7908+Co+Rd+78,+Nisswa,+MN+56468" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        7908 Co Rd 78,<br />
                        Nisswa, MN 56468
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-accent flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Immediate Helpline:</span>
                      <a href={BUSINESS_DETAILS.phoneFormatted} className="hover:text-white transition-colors font-bold block text-lg text-white mt-0.5">
                        {BUSINESS_DETAILS.phone}
                      </a>
                      <span className="text-red-500 font-bold text-[10px] block mt-0.5 uppercase tracking-wider">24/7 Emergency Repairs</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-accent flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Operating Schedule:</span>
                      <span className="text-slate-400 block mt-0.5">Mon - Fri: 7:00 AM - 6:00 PM</span>
                      <span className="text-slate-500 block text-xs">Sat & Sun: Emergency repair lines open</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Trust Badge footer */}
              <div className="mt-12 bg-slate-950/60 border border-slate-800/80 p-4 rounded-2xl flex items-center gap-3 relative z-10 text-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>NATE Certified Staff • 5.0 Star Rated Local MN Contractor</span>
              </div>

            </div>

            {/* Right: Message Form */}
            <div className="lg:col-span-7 bg-white border border-slate-100 p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              
              {isSuccess ? (
                <div className="text-center py-16 space-y-6 my-auto">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-black text-2xl text-slate-900">Message Received!</h3>
                    <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting Lake Shore Heating & Cooling. Our Nisswa customer support team will review your message and reply within 1 business hour.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-xl transition-all cursor-pointer text-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 pb-4 mb-2 flex items-center gap-2">
                    <Send className="w-5 h-5 text-accent" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Send A Digital Inquiry</span>
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                        errors.name 
                          ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                          : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                      )}
                    />
                    {errors.name && <p className="text-xs font-semibold text-red-600">{errors.name}</p>}
                  </div>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(218) 555-0144"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                          errors.phone 
                            ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                            : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                        )}
                      />
                      {errors.phone && <p className="text-xs font-semibold text-red-600">{errors.phone}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="jane@example.com"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                          errors.email 
                            ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                            : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                        )}
                      />
                      {errors.email && <p className="text-xs font-semibold text-red-600">{errors.email}</p>}
                    </div>

                  </div>

                  {/* Inquiry Topic */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Inquiry Topic</label>
                    <div className="relative">
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold focus:outline-none focus:border-accent focus:ring-2 focus:ring-blue-100 transition-all appearance-none cursor-pointer"
                      >
                        <option value="General Inquiry">General Comfort Question</option>
                        <option value="Replacement Estimate">Request Replacement Estimate</option>
                        <option value="Maintenance Programs">HVAC Maintenance Plans</option>
                        <option value="Billing & Invoices">Billing & Accounts</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-bold">▼</div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Your Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Type your message details here..."
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all resize-none",
                        errors.message 
                          ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                          : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                      )}
                    />
                    {errors.message && <p className="text-xs font-semibold text-red-600">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-bold py-4 rounded-2xl shadow-lg transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <span>Submit Digital Inquiry</span>
                    )}
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>
      </div>
    </>
  );
}
