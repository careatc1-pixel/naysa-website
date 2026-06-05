'use client';
import React, { useState } from 'react';
import { Hotel, Briefcase, Plane, Compass, ShieldCheck } from 'lucide-react';

const destinationData = {
  Africa: [
    { title: "Kenya", img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&auto=format&fit=crop&q=80" },
    { title: "Mauritius", img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&auto=format&fit=crop&q=80" },
    { title: "Morocco", img: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=500&auto=format&fit=crop&q=80" },
    { title: "South Africa", img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=500&auto=format&fit=crop&q=80" }
  ],
  Asia: [
    { title: "India", img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&auto=format&fit=crop&q=80" },
    { title: "Bhutan", img: "https://images.unsplash.com/photo-1578593139893-cb5e373a6286?w=500&auto=format&fit=crop&q=80" },
    { title: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&auto=format&fit=crop&q=80" },
    { title: "Azerbaijan", img: "https://images.unsplash.com/photo-1618073539571-081e600ef726?w=500&auto=format&fit=crop&q=80" }
  ],
  Europe: [
    { title: "France", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&auto=format&fit=crop&q=80" },
    { title: "Greece", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&auto=format&fit=crop&q=80" },
    { title: "Italy", img: "https://images.unsplash.com/photo-1471623432079-de952d421722?w=500&auto=format&fit=crop&q=80" },
    { title: "Norway", img: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=500&auto=format&fit=crop&q=80" }
  ]
};

const partnerLogos = ["Taj Hotels", "Oberoi", "The Leela", "Four Seasons", "Aman Resorts"];

export default function Services() {
  const [activeTab, setActiveTab] = useState<'Africa' | 'Asia' | 'Europe'>('Asia');

  return (
    <div className="bg-white font-sans antialiased text-gray-800">
      
      {/* SECTION 1: WHO WE ARE */}
      <section id="about" className="py-24 max-w-4xl mx-auto px-6 text-center border-b border-gray-100">
        <h2 className="text-5xl md:text-6xl font-serif text-[#B38F4F] italic mb-8">Who We Are</h2>
        <div className="space-y-6 text-sm md:text-base text-gray-600 leading-relaxed font-light">
          <p className="font-medium text-gray-900 text-lg">Experience the Epitome of Luxury Travel with Naysa</p>
          <p>Naysa Excursion & Hospitality is not just a travel management channel; we are artisans of tailored journeys that redefine your hospitality expectations.</p>
          <p className="border-t border-dashed border-gray-200 pt-6 mt-6 italic text-[#B38F4F] font-serif text-xl">"Our Journey: From Passion to Prestige"</p>
          <p>Founded with an absolute passion for flawless logistics execution, we have evolved into a premier nationwide service suite.</p>
        </div>
      </section>

      {/* MID-BANNER PROFILE STATEMENT */}
      <div className="relative h-[45vh] bg-cover bg-fixed bg-center flex items-center justify-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&auto=format&fit=crop&q=80')` }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <h3 className="relative text-3xl md:text-5xl font-serif text-white tracking-widest uppercase font-light text-center px-4">
          Where Would You Like To Go?
        </h3>
      </div>

      {/* SECTION 2: WHAT WE OFFER */}
      <section id="services" className="py-24 bg-[#FAF9F5] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-serif text-[#B38F4F] italic mb-4">What We Offer</h2>
            <p className="text-gray-400 text-xs uppercase tracking-[0.2em]">Crafting Unparalleled Travel Experiences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { icon: Hotel, title: "Hotel Bookings", desc: "Discover opulent palace retreats and luxury stays." },
              { icon: Briefcase, title: "Corporate Offsite", desc: "Elevate your corporate blueprints with smart logistics." },
              { icon: Plane, title: "Private Jet", desc: "Soar the skies in luxury with private execution." },
              { icon: Compass, title: "Limousine Service", desc: "Bespoke chauffeured transit networks at your disposal." },
              { icon: ShieldCheck, title: "Holiday Packages", desc: "Embrace curated exotic vacations engineered flawlessly." }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white border-t-4 border-[#B38F4F] p-6 rounded-b-xl shadow-sm text-center flex flex-col items-center group hover:shadow-md transition-all">
                  <div className="text-[#B38F4F] mb-4 group-hover:scale-110 transition-transform"><Icon size={28} /></div>
                  <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#0A192F] mb-2">{item.title}</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: DYNAMIC DESTINATIONS GRID */}
      <section id="destinations" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-serif text-[#B38F4F] italic mb-2">Destinations</h2>
          <p className="text-xs text-gray-400 uppercase tracking-widest">Explore the World's Finest Collections</p>
        </div>

        {/* Categories Tab Selectors */}
        <div className="flex justify-center gap-4 md:gap-8 mb-12 border-b border-gray-100 pb-4 text-xs font-bold uppercase tracking-widest">
          {(Object.keys(destinationData) as Array<keyof typeof destinationData>).map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 transition-all ${activeTab === tab ? 'text-[#B38F4F] border-b-2 border-[#B38F4F]' : 'text-gray-400'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Active Cards Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {destinationData[activeTab].map((dest, i) => (
            <div key={i} className="group relative h-72 rounded-xl overflow-hidden shadow-sm bg-gray-100">
              <img src={dest.img} alt={dest.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                <h4 className="text-white font-serif text-lg tracking-wide">{dest.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: HOTEL PARTNERS STRIP */}
      <section id="partners" className="py-16 bg-gray-50 border-t border-b border-gray-100 px-6 text-center">
        <h2 className="text-3xl font-serif text-[#B38F4F] italic mb-2">Hotel Partners</h2>
        <p className="text-[11px] text-gray-400 uppercase tracking-widest mb-10">Collaborating with the World's Finest Brands</p>
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center items-center gap-12 font-serif text-lg tracking-widest font-bold text-gray-400 uppercase">
          {partnerLogos.map((logo, index) => (
            <span key={index} className="hover:text-[#B38F4F] transition-colors">{logo}</span>
          ))}
        </div>
      </section>

      {/* SECTION 5: PREMIUM INQUIRY FORM CONTAINER */}
      <section id="contact" className="py-24 max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-serif text-[#B38F4F] italic mb-2">Reach Us</h2>
          <p className="text-xs text-gray-400 uppercase tracking-widest">Let's Create Your Dream Journey Together</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-6 bg-white p-8 border border-gray-100 rounded-2xl shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">First Name *</label>
              <input type="text" required className="w-full border border-gray-200 p-3 rounded-lg text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Last Name *</label>
              <input type="text" required className="w-full border border-gray-200 p-3 rounded-lg text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Email Address *</label>
              <input type="email" required className="w-full border border-gray-200 p-3 rounded-lg text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Contact Number *</label>
              <input type="tel" required className="w-full border border-gray-200 p-3 rounded-lg text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Query Description</label>
            <textarea rows={4} className="w-full border border-gray-200 p-3 rounded-lg text-sm focus:outline-none focus:border-[#B38F4F] bg-gray-50 text-black" placeholder="Describe your operational requirement..."></textarea>
          </div>
          <button type="submit" className="w-full bg-[#0A192F] hover:bg-[#B38F4F] text-white font-bold text-xs uppercase tracking-widest py-4 rounded-lg transition-colors shadow-md">
            Submit Consultation Request
          </button>
        </form>
      </section>

    </div>
  );
}