'use client';
import React from 'react';
import Link from 'next/link';
import { Instagram, Linkedin, Twitter, Globe, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A192F] text-gray-400 font-serif border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
        
        {/* Column 1: Brand Essence (4 Columns) */}
        <div className="md:col-span-4 space-y-4 text-left">
          <h3 className="text-2xl font-serif font-bold tracking-widest text-white uppercase">
            Naysa Excursions & Hospitality
          </h3>
          <p className="text-xs md:text-sm font-light text-gray-400 leading-relaxed max-w-sm">
            Your trusted corporate channel delivering elite institutional hospitality mapping, high-tier MICE events management, and bespoke ground logistics globally.
          </p>
          {/* Social Icons Array Integration */}
          <div className="flex items-center gap-4 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#B38F4F] hover:text-[#0A192F] transition-all text-white">
              <Instagram size={14} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#B38F4F] hover:text-[#0A192F] transition-all text-white">
              <Linkedin size={14} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#B38F4F] hover:text-[#0A192F] transition-all text-white">
              <Twitter size={14} />
            </a>
            <a href="https://wikipedia.org" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#B38F4F] hover:text-[#0A192F] transition-all text-white group" title="Wikipedia Profile">
              <Globe size={14} />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links Suite (2 Columns) */}
        <div className="md:col-span-2 text-left space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Company</h4>
          <ul className="space-y-2.5 text-xs font-medium uppercase tracking-wider">
            <li><Link href="#about" className="hover:text-[#B38F4F] transition-colors">About Us</Link></li>
            <li><Link href="#blog" className="hover:text-[#B38F4F] transition-colors">Our Blog</Link></li>
            <li><Link href="#partners" className="hover:text-[#B38F4F] transition-colors">Partner Us</Link></li>
            <li><Link href="#careers" className="hover:text-[#B38F4F] transition-colors">Careers</Link></li>
          </ul>
        </div>

        {/* Column 3: Portfolios Render (2 Columns) */}
        <div className="md:col-span-2 text-left space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Services Suite</h4>
          <ul className="space-y-2.5 text-xs font-medium uppercase tracking-wider">
            <li><Link href="/domestic-tours" className="hover:text-[#B38F4F] transition-colors">Holiday Module</Link></li>
            <li><Link href="#services" className="hover:text-[#B38F4F] transition-colors">Corporate MICE</Link></li>
            <li><Link href="/medical-tourism" className="hover:text-[#B38F4F] transition-colors">Medical Transit</Link></li>
            <li><Link href="#services" className="hover:text-[#B38F4F] transition-colors">Hotel Bookings</Link></li>
          </ul>
        </div>

        {/* Column 4: Pristine Corporate Headquarters Mapping (4 Columns) */}
        <div className="md:col-span-4 text-left space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Corporate Headquarters</h4>
          <div className="space-y-3.5 text-xs leading-relaxed font-light">
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-[#B38F4F] shrink-0 mt-0.5" />
              <span className="text-gray-300">
                Petronas Tower, Omaxe Heights,<br />Sector 86, Faridabad - 121002
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={14} className="text-[#B38F4F] shrink-0" />
              <a href="tel:+918447472023" className="text-gray-300 hover:text-[#B38F4F] transition-colors font-bold tracking-wide">+91 8447472023</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={14} className="text-[#B38F4F] shrink-0" />
              <a href="mailto:hthakkar@naysaexcursions.com" className="text-gray-300 hover:text-[#B38F4F] transition-colors">hthakkar@naysaexcursions.com</a>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Sub-Ribbon segment layout (With Developer Identity) */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-gray-500">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
          <span>© 2026 NAYSA EXCURSION & HOSPITALITY. All rights reserved.</span>
          <span className="hidden md:inline text-white/20">|</span>
          {/* DEVELOPER BRAND LINE ADDED HERE */}
          <span className="text-gray-400 font-black tracking-wider normal-case">
            Developed by <span className="text-[#B38F4F] tracking-widest uppercase">Atharv Tech Co.</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#contact" className="hover:text-white transition-colors">Terms & Conditions</a>
          <a href="#contact" className="hover:text-white transition-colors">Privacy Protocol</a>
        </div>
      </div>

    </footer>
  );
}