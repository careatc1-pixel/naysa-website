'use client';
import React from 'react';
import { HeartPulse, Building2, Landmark, Award, Compass, PlaneTakeoff, Globe } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800 font-sans antialiased selection:bg-[#B38F4F]/20">
      
      {/* HERO SECTION: Global Hospitality Credentials */}
      <section className="relative min-h-[50vh] bg-[#0A192F] flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop&q=80')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A192F]/60"></div>

        <div className="relative max-w-4xl mx-auto text-center space-y-4 z-10 pt-12">
          <span className="bg-[#B38F4F] text-white text-[9px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-md inline-block">
            Corporate Introduction
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-white tracking-tight leading-tight">
            Naysa Excursions & <br />
            <span className="text-[#B38F4F] italic font-normal">Hospitality</span>
          </h1>
          <div className="h-[2px] w-20 bg-[#B38F4F] mx-auto my-4"></div>
          <p className="text-gray-300 text-xs md:text-sm max-w-xl mx-auto font-light leading-relaxed tracking-wide">
            A comprehensive, premium one-stop matrix delivering global hospitality blueprints, high-tier institutional MICE frameworks, and flawless lifestyle travel operations.
          </p>
        </div>
      </section>

      {/* CORE CAPABILITIES OVERVIEW */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-[10px] tracking-[0.25em] font-black uppercase text-[#B38F4F] block">// The Executive Manifesto</span>
            <h2 className="text-4xl font-serif font-bold text-[#0A192F] leading-tight">
              Crafting Unrivaled Corporate <span className="italic font-normal text-[#B38F4F]">Solutions</span>
            </h2>
            <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">
              At Naysa Excursions & Hospitality, we specialize in engineering seamless, highly personalized, and rigorous corporate frameworks across a wide spectrum of industrial hospitality verticals.
            </p>
            <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed border-l-2 border-[#B38F4F] pl-4 italic bg-gray-50 py-3 rounded-r-xl">
              With a strong foundation built on elite industry coordination and a client-centric approach, we pride ourselves on understanding architectural requirements thoroughly and executing assignments with absolute precision.
            </p>
          </div>

          {/* Core Features Array Grid Selection */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              { title: "Medical Tourism & Healthcare", desc: "Dedicated global clinical pathways and personalized attendant coordination frameworks.", icon: HeartPulse },
              { title: "Corporate Events (MICE)", desc: "High-level institutional summits, milestone business conferences, and strategic modules.", icon: Building2 },
              { title: "Pan-India Hotel Booking Suite", desc: "Instant access to verified luxury five-star inventories and exclusive private palace retreats.", icon: Landmark },
              { title: "Social Events & Destination Weddings", desc: "Turnkey architectural execution for high-profile family social gatherings flawlessly.", icon: Award },
              { title: "Sports Movements & Retreats", desc: "Highly complex group transits, customized athlete mobility routing, and sports offsites.", icon: Compass },
              { title: "Travel & Total Mobility Solutions", desc: "Rigorous high-tier ground fleet deployment and absolute micro-transit tracking setups.", icon: PlaneTakeoff }
            ].map((capability, idx) => {
              const Icon = capability.icon;
              return (
                <div key={idx} className="p-5 border border-gray-100 rounded-2xl bg-white shadow-sm hover:border-[#B38F4F]/30 hover:shadow-md transition-all flex gap-4">
                  <div className="text-[#B38F4F] shrink-0"><Icon size={20} /></div>
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-sm text-[#0A192F]">{capability.title}</h4>
                    <p className="text-[11px] text-gray-400 font-light leading-relaxed">{capability.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SPECIALIZED ADVANCED MEDICAL TOURISM GLOBAL PANEL */}
      <section className="py-24 bg-[#0A192F] text-white px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#B38F4F_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 space-y-4 text-left lg:border-r lg:border-white/10 lg:pr-8">
            <span className="bg-[#B38F4F] text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded">
              International Healthcare Node
            </span>
            <h3 className="text-3xl md:text-4xl font-serif text-white font-normal leading-tight">
              Elite Treatment <br /><span className="text-[#B38F4F] italic">Coordination Desk</span>
            </h3>
            <p className="text-gray-400 text-xs font-light leading-relaxed">
              We specialize in state-of-the-art Medical Tourism solutions with a dedicated panel of highly experienced doctors and legendary healthcare provider syndicates inside India and Delhi NCR.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              "Doctor & Hospital Appointments Scheduling",
              "Custom Medical Treatment Map Coordination",
              "Priority Medical Visa Invitation Assistance",
              "Aviation Ticket Arrangements & Air Ambulance Support",
              "Luxury Hotel & Private Recovery Suite Management",
              "Private Airport Tarmac Transfers & Local Transit",
              "End-to-End On-Ground Caregiver Assistance",
              "Continuous Global Family Progress Reporting Loops"
            ].map((protocol, index) => (
              <div key={index} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors">
                <div className="w-5 h-5 rounded-full bg-[#B38F4F]/20 border border-[#B38F4F] flex items-center justify-center text-[#B38F4F] shrink-0 text-xs font-black">✓</div>
                <span className="text-xs text-gray-200 font-light tracking-wide">{protocol}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* VALUE DECLARATION FOOTPRINT STATEMENT */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex p-3 rounded-full bg-[#FAF9F5] text-[#B38F4F] mb-4"><Globe size={24} /></div>
        <h2 className="text-4xl font-serif text-[#0A192F] font-normal mb-4">Our Commitment</h2>
        <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed max-w-2xl mx-auto">
          Our unyielding blueprint objective is to engineer a seamless, maximum comfort, and hyper-reliable institutional operational ecosystem while maintaining the highest standard thresholds of international hospitality and medical tracking.
        </p>
        <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-center items-center gap-6">
          <div className="text-center sm:text-left">
            <div className="text-[10px] uppercase font-black tracking-widest text-gray-400">Institutional Contact Desk</div>
            <div className="text-xs font-bold text-[#0A192F] mt-0.5">hthakkar@naysaexcursions.com</div>
          </div>
          <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>
          <a href="/#contact" className="bg-[#0A192F] hover:bg-[#B38F4F] text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-xl transition-colors shadow-sm">
            Initiate Corporate Collaboration
          </a>
        </div>
      </section>

      {/* Footer component completely removed from here to prevent duplicate render */}
    </main>
  );
}