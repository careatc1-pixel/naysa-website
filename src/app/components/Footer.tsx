import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0A192F] text-white pt-20 pb-10 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-12 mb-8">
        
        {/* Brand Summary */}
        <div>
          <h4 className="font-serif text-2xl tracking-widest mb-4">NAYSA</h4>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            Your trusted B2B channel delivering elite institutional hospitality mapping, high-tier MICE events management, and corporate ground logistics monitoring system globally.
          </p>
        </div>

        {/* Corporate Base Info */}
        <div className="p-6 bg-gray-900/40 border border-gray-800 rounded-xl">
          <span className="text-[10px] text-[#D4AF37] tracking-widest uppercase font-bold block mb-2">India Operations Base</span>
          <p className="text-xs text-gray-300 font-light leading-relaxed">
            187, Raja Garden, New Delhi - 110015<br />
            <span className="block mt-2 font-medium">Contact: +91 9910005385</span>
            <span className="block text-gray-400 text-[11px]">travel@naysahospitality.com</span>
          </p>
        </div>

        {/* Global Coordination Base */}
        <div className="p-6 bg-gray-900/40 border border-gray-800 rounded-xl">
          <span className="text-[10px] text-[#D4AF37] tracking-widest uppercase font-bold block mb-2">Global Partner Hub</span>
          <p className="text-xs text-gray-300 font-light leading-relaxed">
            1893 Stevington Crescent, Mississauga, ON L5N 7S5, Canada<br />
            <span className="block mt-2 font-medium">Contact: +1 647-548-7082</span>
            <span className="block text-gray-400 text-[11px]">global@naysahospitality.com</span>
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between text-center items-center text-gray-500 text-[11px] uppercase tracking-wider gap-4">
        <p>© 2026 Naysa Excursion & Hospitality. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}