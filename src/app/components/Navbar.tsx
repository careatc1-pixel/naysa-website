'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white/95 text-gray-800 sticky top-0 z-50 shadow-sm border-b border-gray-100 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* Luxury Elegant Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="text-3xl font-serif font-black tracking-tighter bg-gradient-to-r from-[#B38F4F] via-[#D4AF37] to-[#B38F4F] bg-clip-text text-transparent">
            NEH
          </div>
          <div className="flex flex-col border-l border-gray-300 pl-3">
            <span className="text-xl font-serif font-bold tracking-widest text-[#0A192F] uppercase">
              Naysa
            </span>
            <span className="text-gray-400 font-light text-[9px] tracking-[0.18em] uppercase -mt-0.5">
              Excursion & Hospitality
            </span>
          </div>
        </Link>

        {/* Updated Minimal Navigation Links with Medical Tourism */}
        <div className="hidden md:flex items-center gap-7 text-[12px] lg:gap-8 lg:text-[13px] uppercase tracking-widest font-medium text-gray-600">
          <Link href="/" className="hover:text-[#B38F4F] transition-colors">Home</Link>
          <Link href="#about" className="hover:text-[#B38F4F] transition-colors">Who We Are</Link>
          <Link href="#services" className="hover:text-[#B38F4F] transition-colors">What We Offer</Link>
          <Link href="#destinations" className="hover:text-[#B38F4F] transition-colors">Destinations</Link>
          
          {/* Newly Added Medical Tourism Option */}
          <Link href="#medical-tourism" className="text-[#B38F4F] font-bold hover:text-[#0A192F] transition-colors flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
            Medical Tourism
          </Link>
          
          <Link href="#partners" className="hover:text-[#B38F4F] transition-colors">Hotel Partners</Link>
          <Link href="#contact" className="bg-[#0A192F] text-white px-5 py-3 rounded-md font-bold text-xs tracking-widest hover:bg-[#B38F4F] transition-all">
            Reach Us
          </Link>
        </div>
      </div>
    </nav>
  );
}