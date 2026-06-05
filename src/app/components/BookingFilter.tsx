'use client';

export default function BookingFilter() {
  return (
    <section id="booking-filters" className="py-12 bg-[#F8FAFC] -mt-16 relative z-20 max-w-6xl mx-auto px-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
        
        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Select Location</label>
          <select className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg text-xs text-gray-700 focus:outline-none focus:border-[#D4AF37]">
            <option>Udaipur, Rajasthan</option>
            <option>Goa, India</option>
            <option>Shimla, Himachal</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Search Type</label>
          <select className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg text-xs text-gray-700 focus:outline-none focus:border-[#D4AF37]">
            <option>Social & Wedding</option>
            <option>Corporate Retreat</option>
            <option>MICE Conferences</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Select Range/Budget</label>
          <select className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg text-xs text-gray-700 focus:outline-none focus:border-[#D4AF37]">
            <option>₹45,000 / Pax</option>
            <option>₹28,000 / Pax</option>
            <option>₹35,000 / Pax</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Select Date Range</label>
          <input type="date" className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-xs text-gray-700 focus:outline-none focus:border-[#D4AF37]" />
        </div>

        <div>
          <button className="w-full bg-[#0A192F] text-white hover:bg-[#D4AF37] hover:text-[#0A192F] transition-all p-3 rounded-lg font-bold text-xs uppercase tracking-widest shadow-md">
            Plan Now 🔍
          </button>
        </div>

      </div>
    </section>
  );
}