'use client';

import React, { useState } from 'react';
import { X, Calendar, User, Phone, Mail, MapPin, CheckCircle2, ChevronRight, ShieldCheck, Flame, Snowflake, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BUSINESS_DETAILS } from '@/lib/schema';

interface BookServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookServiceModal({ isOpen, onClose }: BookServiceModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: 'Heating Repair',
    city: 'Nisswa',
    address: '',
    date: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.address.trim()) newErrors.address = 'Street address is required';
    if (!formData.date) newErrors.date = 'Preferred date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 2 && validateStep2()) {
      setIsSubmitting(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setStep(3);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      serviceType: 'Heating Repair',
      city: 'Nisswa',
      address: '',
      date: '',
      message: '',
    });
    setErrors({});
    setStep(1);
    onClose();
  };

  const serviceOptions = [
    'Furnace Repair',
    'Furnace Installation',
    'Heating Maintenance',
    'Emergency Heating SOS',
    'AC Repair',
    'AC Installation',
    'AC Maintenance',
    'Ductless Mini Splits',
    'Indoor Air Quality',
    'Boilers & Water Heaters',
    'Commercial HVAC',
  ];

  const cities = [
    'Nisswa',
    'Brainerd',
    'Baxter',
    'Crosslake',
    'Breezy Point',
    'Crosby',
    'Pequot Lakes',
    'Pine River',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300"
        onClick={resetForm}
      />

      {/* Modal Card */}
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl relative z-10 overflow-hidden transform transition-all duration-300 animate-fade-up">
        
        {/* Header Indicator */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button 
            onClick={resetForm}
            className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-accent mb-2">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Fast Dispatch System</span>
          </div>
          
          <h3 className="font-heading font-extrabold text-2xl">
            {step === 3 ? 'Booking Confirmed!' : 'Request Comfort Service'}
          </h3>
          <p className="text-slate-400 text-sm mt-1 leading-relaxed">
            {step === 1 && 'Fill out your contact details to start your local HVAC service request.'}
            {step === 2 && 'Give us your scheduling preferences to finalize the dispatch booking.'}
            {step === 3 && 'Our NATE-certified dispatcher will call you immediately to confirm.'}
          </p>

          {/* Progress Indicators */}
          {step < 3 && (
            <div className="flex gap-2 mt-6">
              <div className={cn("h-1.5 rounded-full flex-1 transition-all duration-300", step >= 1 ? "bg-accent" : "bg-slate-800")} />
              <div className={cn("h-1.5 rounded-full flex-1 transition-all duration-300", step >= 2 ? "bg-accent" : "bg-slate-800")} />
            </div>
          )}
        </div>

        {/* Form Body */}
        <div className="p-8">
          
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5">
              
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Your Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className={cn(
                      "w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                      errors.name 
                        ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                        : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                    )}
                  />
                </div>
                {errors.name && <p className="text-xs font-semibold text-red-600">{errors.name}</p>}
              </div>

              {/* Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(218) 555-0199"
                      className={cn(
                        "w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                        errors.phone 
                          ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                          : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                      )}
                    />
                  </div>
                  {errors.phone && <p className="text-xs font-semibold text-red-600">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className={cn(
                        "w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                        errors.email 
                          ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                          : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                      )}
                    />
                  </div>
                  {errors.email && <p className="text-xs font-semibold text-red-600">{errors.email}</p>}
                </div>

              </div>

              {/* Service Type Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Requested Service</label>
                <div className="relative">
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold focus:outline-none focus:border-accent focus:ring-2 focus:ring-blue-100 transition-all appearance-none cursor-pointer"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-bold">▼</div>
                </div>
              </div>

              {/* Action */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl shadow-lg hover:-translate-y-0.5 active:scale-100 transition-all duration-200 cursor-pointer mt-2"
              >
                <span>Continue Scheduling</span>
                <ChevronRight className="w-5 h-5" />
              </button>

            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Location selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* City */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Your City</label>
                  <div className="relative">
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold focus:outline-none focus:border-accent focus:ring-2 focus:ring-blue-100 transition-all appearance-none cursor-pointer"
                    >
                      {cities.map((city) => (
                        <option key={city} value={city}>{city}, MN</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-bold">▼</div>
                  </div>
                </div>

                {/* Preferred Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Preferred Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={cn(
                        "w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all cursor-pointer",
                        errors.date 
                          ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                          : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                      )}
                    />
                  </div>
                  {errors.date && <p className="text-xs font-semibold text-red-600">{errors.date}</p>}
                </div>

              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Street Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Lakeshore Drive"
                    className={cn(
                      "w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all",
                      errors.address 
                        ? "border-red-300 bg-red-50/20 focus:ring-red-200" 
                        : "border-slate-200 bg-slate-50/50 focus:border-accent focus:ring-blue-100"
                    )}
                  />
                </div>
                {errors.address && <p className="text-xs font-semibold text-red-600">{errors.address}</p>}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Additional Details (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={2}
                  placeholder="Describe your issue or custom request..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold focus:outline-none focus:border-accent focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-4 rounded-2xl transition-all cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-[2] bg-cta hover:bg-red-700 disabled:bg-slate-400 text-white font-bold py-4 rounded-2xl shadow-lg hover:-translate-y-0.5 active:scale-100 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Scheduling Dispatch...</span>
                    </>
                  ) : (
                    <span>Submit Service Request</span>
                  )}
                </button>
              </div>

            </form>
          )}

          {step === 3 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10 animate-pulse" />
              </div>
              <div className="space-y-2">
                <h4 className="font-heading font-extrabold text-2xl text-slate-900">Request Sent Successfully!</h4>
                <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="font-bold text-slate-800">{formData.name}</span>. Your request for <span className="font-bold text-slate-800">{formData.serviceType}</span> in <span className="font-bold text-slate-800">{formData.city}</span> has been processed.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl max-w-sm mx-auto text-xs text-slate-600 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="font-bold text-slate-800 block text-sm">Response Guarantee:</span>
                  <span>We will contact you at <span className="font-bold text-slate-800">{formData.phone}</span> within 15 minutes to confirm booking time.</span>
                </div>
              </div>
              <button
                onClick={resetForm}
                className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-md cursor-pointer"
              >
                Done
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
