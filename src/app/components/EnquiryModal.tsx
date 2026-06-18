'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Send, X, User, Mail, Phone, Users, MapPin, Compass, MessageSquare, Calendar } from 'lucide-react';

export default function Navbar() {
  const [imgError, setImgError] = useState(false);
  
  // Modal Control States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Comprehensive Customer Enquiry State Data with Date Integration
  const [enquiryDetails, setEnquiryDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    paxCount: '1',
    targetDestination: '',
    tourCategory: '',
    travelDate: '',
    customMessage: ''
  });

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSubmitted(false);
      setEnquiryDetails({
        fullName: '',
        email: '',
        phone: '',
        paxCount: '1',
        targetDestination: '',
        tourCategory: '',
        travelDate: '',
        customMessage: ''
      });
    }, 2500);
  };

  return (
    <>
      {/* 1. STABLE BRAND LOGO BLOCK (Hamesha ek hi jagah fixed lock rahega) */}
      <div className="fixed top-0 left-0 h-24 pl-6 z-[60] flex items-center bg-white pointer-events-auto select-none">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative h-24 w-36 flex items-center justify-center overflow-hidden">
            {!imgError ? (
              <Image 
                src="/finale_NaysaEx_Logo.png" 
                alt="Naysa Emblem" 
                width={144} 
                height={115}
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                style={{ mixBlendMode: 'multiply' }}
                onError={() => setImgError(true)}
                priority
              />
            ) : (
              <span className="text-4xl font-serif font-bold tracking-tight text-[#B38F4F]">NEH</span>
            )}
          </div>
          <div className="h-12 w-[1px] bg-gray-300"></div>
          <div className="flex flex-col justify-center">
            <span className="text-2xl font-serif font-black text-[#0A192F] tracking-wider uppercase leading-none">Naysa</span>
            <span className="text-gray-900 font-black text-[13px] tracking-[0.05em] uppercase mt-1.5 whitespace-nowrap block">
              Excursion & Hospitality
            </span>
          </div>
        </Link>
      </div>

      {/* 2. FIXED NAVIGATION BAR BASE WRAPPER (Center Aligned Menu Routing) */}
      <nav className="fixed top-0 inset-x-0 h-24 bg-white text-gray-800 z-50 shadow-sm border-b border-gray-100 backdrop-blur-md flex items-center justify-center px-6 select-none">
        
        {/* Spacer to shift center links cleanly away from fixed logo block area */}
        <div className="w-[380px] shrink-0 hidden xl:block" />

        {/* Center Links Section */}
        <div className="flex items-center justify-center gap-10 flex-1">
          <div className="hidden md:flex items-center gap-8 text-[13px] uppercase tracking-[0.15em] font-bold text-gray-600">
            <Link href="#about" className="hover:text-[#B38F4F] transition-colors whitespace-nowrap">About Us</Link>
            <Link href="#blog" className="hover:text-[#B38F4F] transition-colors whitespace-nowrap">Blog</Link>
            <Link href="#partners" className="hover:text-[#B38F4F] transition-colors whitespace-nowrap">Partner Us</Link>
            <Link href="#careers" className="hover:text-[#B38F4F] transition-colors whitespace-nowrap">Careers</Link>
          </div>
        </div>

        {/* Right Side: Plan My Tour Button (RE-LINKED to Enquiry Modal) */}
        <div className="shrink-0">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-black text-xs tracking-widest uppercase group transition-all focus:outline-none whitespace-nowrap"
          >
            <div className="bg-red-600 text-white p-2.5 rounded-lg group-hover:bg-red-700 shadow-sm transition-colors">
              <Send size={12} className="transform rotate-45" />
            </div>
            <span>Plan My Tour</span>
          </button>
        </div>

        {/* FIXED OVERLAY: CENTERED OPAQUE CUSTOMER ENQUIRY MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsModalOpen(false)} />
            
            {/* Opaque Centered Form Shield Body */}
            <div className="relative bg-[#0A192F]/95 border border-white/20 w-full max-w-lg rounded-3xl p-5 md:p-6 shadow-2xl text-left my-auto transform transition-all duration-300 scale-100 text-white overflow-hidden">
              
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-1.5 transition-colors focus:outline-none"
              >
                <X size={14} />
              </button>

              <div className="mb-4">
                <span className="bg-[#B38F4F] text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded inline-block mb-1">
                  Naysa Hospitality Desk
                </span>
                <h3 className="text-xl font-serif font-bold text-white tracking-wide">
                  Submit Customer Enquiry
                </h3>
                <p className="text-gray-300 text-[11px] font-light">
                  Please fill in your details. Our team will verify and curate your custom package.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-lg font-bold">✓</div>
                  <h4 className="font-bold text-sm text-white">Enquiry Registered!</h4>
                  <p className="text-xs text-gray-300 font-light">Our holiday coordinator will call you back within 15 minutes.</p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-3 text-[11px]">
                  
                  {/* Field 1: Full Name */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 text-white/40" size={13} />
                      <input 
                        type="text" 
                        required 
                        value={enquiryDetails.fullName}
                        onChange={(e) => setEnquiryDetails({...enquiryDetails, fullName: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 p-2.5 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30" 
                        placeholder="Enter full name" 
                      />
                    </div>
                  </div>

                  {/* Field 2 & 3: Email & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 text-white/40" size={13} />
                        <input 
                          type="email" 
                          required 
                          value={enquiryDetails.email}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, email: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2.5 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30" 
                          placeholder="name@domain.com" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Contact Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 text-white/40" size={13} />
                        <input 
                          type="tel" 
                          required 
                          value={enquiryDetails.phone}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, phone: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2.5 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30" 
                          placeholder="Mobile Number" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Field 4 & 5: Destination & Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Preferred Destination *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 text-white/40" size={13} />
                        <select 
                          required
                          value={enquiryDetails.targetDestination}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, targetDestination: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2.5 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white cursor-pointer"
                        >
                          <option value="" className="text-gray-900">Select Location</option>
                          <option value="Goa" className="text-gray-900">Goa (Beach Retreat)</option>
                          <option value="Rajasthan" className="text-gray-900">Rajasthan (Heritage Circuit)</option>
                          <option value="Himachal" className="text-gray-900">Himachal (Himalayan Escape)</option>
                          <option value="Andaman" className="text-gray-900">Andaman Islands</option>
                          <option value="Uttarakhand" className="text-gray-900">Uttarakhand Hills</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Enquiry Category *</label>
                      <div className="relative">
                        <Compass className="absolute left-3 top-2.5 text-white/40" size={13} />
                        <select 
                          required
                          value={enquiryDetails.tourCategory}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, tourCategory: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2.5 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white cursor-pointer"
                        >
                          <option value="" className="text-gray-900">Select Category</option>
                          <option value="Corporate MICE" className="text-gray-900">Corporate MICE & Offsite</option>
                          <option value="Family Holiday" className="text-gray-900">Family Luxury Package</option>
                          <option value="Wedding Social" className="text-gray-900">Social Events & Weddings</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Field 6 & 7: Pax Count & Travel Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Expected Guests (PAX) *</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-2.5 text-white/40" size={13} />
                        <select 
                          value={enquiryDetails.paxCount}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, paxCount: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2.5 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white cursor-pointer"
                        >
                          <option value="1" className="text-gray-900">1 Person (Individual Stay)</option>
                          <option value="2-5" className="text-gray-900">2 - 5 Persons</option>
                          <option value="5-15" className="text-gray-900">5 - 15 Persons</option>
                          <option value="15-50" className="text-gray-900">15 - 50 Persons (MICE)</option>
                          <option value="50+" className="text-gray-900">50+ Persons (Large Event)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Travel Date *</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 text-white/40" size={13} />
                        <input 
                          type="date"
                          required
                          value={enquiryDetails.travelDate}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, travelDate: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Field 8: Custom Note Description */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Specific Requirements / Notes</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-2.5 text-white/40" size={13} />
                      <textarea 
                        rows={2}
                        value={enquiryDetails.customMessage}
                        onChange={(e) => setEnquiryDetails({...enquiryDetails, customMessage: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-xl text-xs focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30 resize-none" 
                        placeholder="Tell us more about your requirements..."
                      />
                    </div>
                  </div>

                  {/* Action Button */}
                  <button 
                    type="submit" 
                    className="w-full bg-[#B38F4F] hover:bg-white hover:text-[#0A192F] text-white font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition-all shadow-md mt-1 transform active:scale-[0.99] focus:outline-none"
                  >
                    Confirm Priority Enquiry Call
                  </button>

                </form>
              )}

            </div>
          </div>
        )}
      </nav>

      {/* 3. CONTENT BUFFER BLOCK */}
      <div className="h-24 w-full block" />
    </>
  );
}