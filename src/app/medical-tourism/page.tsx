'use client';
import React, { useState } from 'react';
import { PlusCircle, ShieldCheck, Activity, Award, Heart, CheckCircle2, Search, ArrowRight, Phone, Mail, Users, Star } from 'lucide-react';
import Link from 'next/link';

export default function MedicalTourism() {
  const [searchQuery, setSearchQuery] = useState({
    treatment: '',
    hospital: '',
    city: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSearchTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="bg-white font-sans antialiased text-gray-800">
      
      {/* HERO SECTION: Enterprise Level Healing Credentials */}
      <section className="relative min-h-[70vh] bg-[#0A192F] flex items-center justify-center px-6 overflow-hidden">
        {/* Aesthetic Background Grid & Image Overlay */}
        <div className="absolute inset-0 opacity-10 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&auto=format&fit=crop&q=80')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A192F]/50"></div>

        <div className="relative max-w-5xl mx-auto text-center space-y-6 z-10 pt-12">
          <span className="bg-[#B38F4F] text-white text-[10px] font-black uppercase tracking-[0.25em] px-4 py-1.5 rounded-md inline-block">
            Naysa Healthcare Logistics
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-normal text-white leading-tight">
            We Help To Choose The <br />
            <span className="text-[#B38F4F] italic">Best Hospital</span> & <span className="text-[#B38F4F] italic">Best Care</span>
          </h1>
          <p className="text-gray-300 text-xs md:text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Naysa Excursion & Hospitality bridges the gap between elite global medical institutions and corporate domestic transit monitoring. Flawless logistical execution for your health recovery journeys.
          </p>

          {/* DYNAMIC SEARCH CONSOLE (Matching reference video functionality) */}
          <form onSubmit={handleSearchTrigger} className="bg-white p-3 rounded-2xl shadow-xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-3 items-center mt-10 border border-gray-100">
            <div className="flex flex-col text-left px-2 border-r border-gray-100 last:border-0">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider mb-1">Treatment Type</span>
              <select 
                value={searchQuery.treatment}
                onChange={(e) => setSearchQuery({...searchQuery, treatment: e.target.value})}
                className="text-xs font-bold text-gray-800 bg-transparent outline-none cursor-pointer w-full"
              >
                <option value="">Select Speciality</option>
                <option value="Cardiology">Cardiology (Heart Care)</option>
                <option value="Orthopedics">Orthopedics & Joint Replacement</option>
                <option value="Oncology">Oncology (Cancer Treatment)</option>
                <option value="Neurology">Neurology & Spine Surgery</option>
              </select>
            </div>

            <div className="flex flex-col text-left px-2 border-r border-gray-100 last:border-0">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider mb-1">Preferred Hospital</span>
              <select 
                value={searchQuery.hospital}
                onChange={(e) => setSearchQuery({...searchQuery, hospital: e.target.value})}
                className="text-xs font-bold text-gray-800 bg-transparent outline-none cursor-pointer w-full"
              >
                <option value="">Select Network Group</option>
                <option value="Medanta">Medanta - The Medicity</option>
                <option value="Fortis">Fortis Healthcare Group</option>
                <option value="Apollo">Apollo Hospitals Suite</option>
                <option value="Max">Max Super Speciality</option>
              </select>
            </div>

            <div className="flex flex-col text-left px-2 last:border-0">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider mb-1">Target City</span>
              <select 
                value={searchQuery.city}
                onChange={(e) => setSearchQuery({...searchQuery, city: e.target.value})}
                className="text-xs font-bold text-gray-800 bg-transparent outline-none cursor-pointer w-full"
              >
                <option value="">Select Destination</option>
                <option value="Delhi-NCR">Delhi NCR (Gurugram/Faridabad)</option>
                <option value="Mumbai">Mumbai Suite</option>
                <option value="Chennai">Chennai Hub</option>
                <option value="Bengaluru">Bengaluru Node</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-[#0A192F] hover:bg-[#B38F4F] text-white text-xs font-bold uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md">
              <span>Find Expert Care</span> <Search size={14} />
            </button>
          </form>

          {isSubmitted && (
            <div className="text-xs text-[#B38F4F] font-bold mt-2 animate-pulse bg-white/10 py-2 rounded-xl inline-block px-4 border border-[#B38F4F]/30">
              ✓ Fetching live clinical credentials & luxury private room availabilities...
            </div>
          )}
        </div>
      </section>

      {/* METRICS TRACKING DASHBOARD BAR (1:1 with reference video format) */}
      <section className="bg-gray-50 border-b border-gray-100 py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {[
            { metric: "3000+", label: "Happy Patients", icon: Heart },
            { metric: "50+", label: "Top JCI Hospitals", icon: ShieldCheck },
            { metric: "200+", label: "Elite Super Doctors", icon: Award },
            { metric: "10+", label: "Destinations Managed", icon: Activity },
            { metric: "20%", label: "Average Financial Savings", icon: CheckCircle2 }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex flex-col items-center space-y-1 p-2 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="text-[#B38F4F] mb-1"><Icon size={20} /></div>
                <div className="text-xl md:text-2xl font-black text-[#0A192F] tracking-tight">{item.metric}</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SPECIALIZED PACKAGES & TREATMENT SUITE */}
      <section className="py-24 px-6 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif text-[#B38F4F] italic mb-4">Our Medical Specialities</h2>
            <p className="text-gray-400 text-xs uppercase tracking-[0.2em]">World-class medical operations backed by luxury concierge handling</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "Cardiac Operations", desc: "Complex bypass operations, valve modifications, and custom recovery layouts.", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80" },
              { title: "Orthopedic Care", desc: "Robotic joint replacements, minimal invasive spine operations, and elite physiotherapy.", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80" },
              { title: "Advanced Oncology", desc: "CyberKnife tracking, targeted cellular therapies, and premium private suite setups.", img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=600&auto=format&fit=crop&q=80" },
              { title: "Organ Transplant", desc: "Comprehensive legal assistance, transparent coordination, and multi-disciplinary monitoring.", img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=600&auto=format&fit=crop&q=80" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col group hover:shadow-md transition-all">
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-3 left-3 bg-[#0A192F] text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    Verified Program
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#0A192F] leading-tight mb-2">{item.title}</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed mb-4">{item.desc}</p>
                  </div>
                  <Link href="#medical-inquiry" className="text-xs font-bold text-[#B38F4F] flex items-center gap-1 hover:text-[#0A192F] transition-colors group/link pt-2 border-t border-gray-50">
                    <span>Inquire Now</span> <ArrowRight size={12} className="transform group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY NAYSA FOR HEALTHCARE LOGISTICS */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center border-t border-gray-100">
        <h2 className="text-5xl font-serif text-[#B38F4F] italic mb-6">The Naysa Privilege</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left text-sm text-gray-600 mt-12">
          <div className="space-y-2 border-l-2 border-[#B38F4F] pl-4">
            <h4 className="font-bold text-[#0A192F] uppercase text-xs tracking-wider">End-To-End Medical Concierge</h4>
            <p className="font-light leading-relaxed text-xs">From processing institutional hospital invitations to seamless premium airport transfers, Naysa controls all operational touchpoints completely.</p>
          </div>
          <div className="space-y-2 border-l-2 border-[#B38F4F] pl-4">
            <h4 className="font-bold text-[#0A192F] uppercase text-xs tracking-wider">Transparent Institutional Pricing</h4>
            <p className="font-light leading-relaxed text-xs">Direct billing layouts from partner hospital desks with absolute transparency. Zero hidden margins or operational surprises.</p>
          </div>
        </div>
      </section>

      {/* MEDICAL ENQUIRY DESK FORM */}
      <section id="medical-inquiry" className="py-20 bg-gray-50 border-t border-gray-100 px-6">
        <div className="max-w-2xl mx-auto bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-serif text-[#0A192F] font-bold">Healthcare Inquiry Desk</h3>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Connect directly with our dedicated healthcare logistical leads</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-xs text-left">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Patient or Representative Name *</label>
              <input type="text" required className="w-full border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" placeholder="Enter Full Name" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Email Address *</label>
                <input type="email" required className="w-full border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" placeholder="name@domain.com" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Contact Number *</label>
                <input type="tel" required className="w-full border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" placeholder="Mobile Number" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Current Diagnosis / Brief Medical History</label>
              <textarea rows={3} className="w-full border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black resize-none" placeholder="Please describe treatment requirements or current diagnosis details..."></textarea>
            </div>

            <button type="submit" className="w-full bg-[#0A192F] hover:bg-[#B38F4F] text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-md transform active:scale-[0.99]">
              Submit Priority Healthcare Request
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}