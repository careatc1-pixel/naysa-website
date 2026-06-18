'use client';
import React from 'react';
import { Star, Users, ArrowUpRight, ShieldCheck, Compass } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[88vh] w-full overflow-hidden bg-[#0A192F]">
      
      {/* Cinematic High-Definition Scenic Background Overlaid */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-pulse duration-[8000ms]"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&auto=format&fit=crop&q=80')`,
          animationDuration: '20s'
        }}
      />
      
      {/* Premium Multi-Tier Dark Gradient Shader Shield */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#0A192F]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20" />

      {/* Top Header Utility Floating Micro Anchors */}
      <div className="absolute top-6 right-6 hidden lg:flex items-center gap-3 z-20">
        {[
          { text: 'MICE & Events', icon: Compass },
          { text: 'Stays & Bookings', icon: ShieldCheck },
          { text: 'Mobility & Gifting', icon: ArrowUpRight }
        ].map((tag, index) => {
          const Icon = tag.icon;
          return (
            <button 
              key={index} 
              className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white font-sans text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full hover:bg-[#B38F4F] hover:border-[#B38F4F] transition-all duration-300"
            >
              <Icon size={12} className="opacity-80" />
              <span>{tag.text}</span>
            </button>
          );
        })}
      </div>

      {/* Primary Center Typography & Grid Architecture */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-center text-center">
        
        {/* Core Branding Typography Panel */}
        <div className="space-y-4 max-w-4xl">
          {/* Changed from italic cursive serif to match your corporate bold logo typography */}
          <h1 className="font-serif text-5xl md:text-7xl font-black text-white tracking-[0.25em] uppercase leading-none drop-shadow-lg select-none">
            Naysa
          </h1>
          
          <h2 className="font-serif text-xs md:text-sm font-black tracking-[0.4em] text-[#FAF9F5] uppercase opacity-90 drop-shadow-sm pt-2">
            Excursions & Hospitality
          </h2>
          
          {/* Refined Descriptive Brand Statement */}
          <p className="font-serif text-gray-200/90 text-xs md:text-sm font-light leading-relaxed max-w-xl mx-auto pt-4 tracking-wide">
            At Naysa, We are pleased to introduce ourselves as a comprehensive hospitality and travel management company, offering end-to-end solutions tailored to corporate, institutional, and social requirements. With extensive industry experience and a client-focused approach, we strive to deliver seamless services with professionalism, efficiency, and attention to detail.
          </p>
        </div>

        {/* Glassmorphism Trust Badges Framework */}
        <div className="flex flex-col md:flex-row items-center gap-6 mt-12 w-full justify-center">
          
          {/* Micro-Widget A: Rating Grid Panel */}
          <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-4 text-left shadow-lg hover:border-white/20 transition-all max-w-[280px]">
            <div className="w-10 h-10 rounded-xl bg-[#B38F4F]/20 flex items-center justify-center text-[#B38F4F]">
              <Star size={20} fill="#B38F4F" />
            </div>
            <div>
              <div className="font-serif text-lg font-black text-white leading-none">4.9</div>
              <div className="font-serif text-[10px] text-gray-300 uppercase tracking-widest font-bold mt-1">(2 Decades in service)</div>
              <div className="text-[9px] text-[#B38F4F] font-medium tracking-tight mt-0.5">Corporate & Hospitality Solutions</div>
            </div>
          </div>

          {/* Micro-Widget B: Dynamic Retainer Avatars Strip */}
          <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-4 text-left shadow-lg hover:border-white/20 transition-all max-w-[280px]">
            <div className="flex -space-x-3 overflow-hidden">
              {[
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
              ].map((url, i) => (
                <img 
                  key={i} 
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0A192F] object-cover" 
                  src={url} 
                  alt="Client avatar" 
                />
              ))}
            </div>
            <div>
              <div className="font-serif text-sm font-black text-white tracking-wide uppercase">Our setisfied Clients</div>
              <div className="font-serif text-[9px] text-gray-400 font-medium tracking-wider mt-0.5">Verified Corporate Journeys</div>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Informative Anchor Ribbon Section */}
      <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col sm:flex-row justify-between items-center gap-2 border-t border-white/10 pt-4 text-[10px] tracking-[0.2em] font-bold uppercase text-gray-400">
        <div className="flex items-center gap-2">
          <span className="text-white">Special Vacations</span>
          <span className="opacity-40">/</span>
          <span>Popular Destinations</span>
        </div>
        <a href="#contact" className="text-white hover:text-[#B38F4F] transition-colors flex items-center gap-1 group">
          <span>Explore Protocols</span>
          <ArrowUpRight size={12} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

    </section>
  );
}