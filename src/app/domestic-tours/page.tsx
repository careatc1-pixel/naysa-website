'use client';
import React, { useState } from 'react';
import Footer from "../components/Footer";
import { Check, X, MapPin, Calendar, Compass, Shield, Award } from 'lucide-react';

const domesticDestinations = [
  {
    id: "andaman",
    title: "Andaman & Nicobar Islands",
    tagline: "Pristine beaches with crystal-clear waters & diverse marine life.",
    img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&auto=format&fit=crop&q=80",
    highlights: ["Explore Port Blair historical zones", "Visit Radhanagar Beach (Asia's finest)", "Scuba Diving & Coral Safari", "Visit Samudrika Marine Museum"],
    inclusions: ["3-Star Luxury Accommodation", "Travel by Luxury Volvo Coach", "Local Sightseeing on PVT Basis", "Daily Buffet Breakfasts"]
  },
  {
    id: "goa",
    title: "Goa Beachfront Escape",
    tagline: "Sun-soaked shores, vibrant architecture, and historical choices.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    highlights: ["North Goa Beach Hopping", "Mandovi River Luxury Cruise", "Dudhsagar Waterfalls Trek", "Old Goa Heritage Churches Tour"],
    inclusions: ["Premium Beach Resort Stay", "Airport Transfers on PVT Basis", "South Goa Guided Excursion", "Complimentary Welcome Drinks"]
  },
  {
    id: "jaipur",
    title: "Jaipur - Royal Pink City Heritage",
    tagline: "Grand forts, magnificent palaces, and rich cultural timelines.",
    // FIXED CRASH: Replaced unstable URL with absolute rock-solid premium HD Unsplash production image
    img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&auto=format&fit=crop&q=80",
    highlights: ["Amber Fort Jeep Elephant Safari", "Hawa Mahal Photography Session", "Chokhi Dhani Ethnic Experience", "City Palace Museum Guided Walk"],
    inclusions: ["Heritage Style 4-Star Hotel", "All Intercity Transfers by Sedan", "Traditional Welcome Protocol", "Daily Breakfast & Dinner Suites"]
  }
];

export default function DomesticToursPage() {
  const [activeTour, setActiveTour] = useState(domesticDestinations[0]);

  return (
    <main className="min-h-screen bg-white text-gray-800 font-sans">
      
      <div className="bg-[#FAF9F5] border-b border-gray-100 py-16 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <span className="bg-[#B38F4F] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block mb-3">
            Domestic Destinations Suite
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-black text-[#0A192F] uppercase tracking-tight">
            Affordable Domestic Tour Packages from Delhi
          </h1>
          <p className="text-gray-500 text-sm md:text-base font-light mt-3 max-w-2xl mx-auto leading-relaxed">
            Find out the travel where attractive domestic packages can save pretty good travel budget for you to cherish the luxury experience.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs uppercase font-black tracking-widest text-gray-400 mb-2">Select Your Module</h3>
          {domesticDestinations.map((tour) => (
            <button
              key={tour.id}
              onClick={() => setActiveTour(tour)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 ${
                activeTour.id === tour.id
                  ? 'border-[#B38F4F] bg-[#FAF9F5] shadow-sm'
                  : 'border-gray-100 bg-white hover:border-gray-300'
              }`}
            >
              <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <img src={tour.img} alt={tour.title} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#0A192F]">{tour.title}</h4>
                <p className="text-[11px] text-gray-400 font-light line-clamp-1 mt-0.5">{tour.tagline}</p>
              </div>
            </button>
          ))}

          <div className="pt-6 border-t border-gray-100 space-y-4">
            <div className="flex gap-3 items-start text-xs text-gray-600">
              <Shield size={16} className="text-[#B38F4F] mt-0.5" />
              <div><strong>Hassle-Free Itinerary:</strong> Managed meticulously by local expert coordinators.</div>
            </div>
            <div className="flex gap-3 items-start text-xs text-gray-600">
              <Award size={16} className="text-[#B38F4F] mt-0.5" />
              <div><strong>Affordable Luxury:</strong> Clean 3-Star accommodations with maximum cost efficiency.</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8 border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif font-black text-[#0A192F] tracking-tight">{activeTour.title}</h2>
            <p className="text-[#B38F4F] text-sm font-light italic">{activeTour.tagline}</p>
          </div>

          <div className="h-64 md:h-80 rounded-xl overflow-hidden bg-gray-100 shadow-inner">
            <img src={activeTour.img} alt={activeTour.title} className="w-full h-full object-cover" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-black tracking-widest text-[#0A192F] border-b border-gray-100 pb-2 flex items-center gap-2">
                <Compass size={14} className="text-[#B38F4F]" /> Tour Highlights
              </h4>
              <ul className="space-y-2.5">
                {activeTour.highlights.map((item, index) => (
                  <li key={index} className="text-xs text-gray-600 flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-[#B38F4F] rounded-full mt-1.5 shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs uppercase font-black tracking-widest text-[#0A192F] border-b border-gray-100 pb-2 flex items-center gap-2">
                <Calendar size={14} className="text-[#B38F4F]" /> Inclusion | Exclusion
              </h4>
              <div className="space-y-4">
                <ul className="space-y-2">
                  {activeTour.inclusions.map((inc, index) => (
                    <li key={index} className="text-xs text-gray-600 flex items-center gap-2 font-medium">
                      <Check size={14} className="text-emerald-600 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2 border-t border-gray-100 pt-3 opacity-60">
                  <li className="text-xs text-gray-500 flex items-center gap-2">
                    <X size={14} className="text-red-500 shrink-0" /> Additional Activity / Entry Tickets
                  </li>
                  <li className="text-xs text-gray-500 flex items-center gap-2">
                    <X size={14} className="text-red-500 shrink-0" /> Personal Foods & Laundry Bills
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#0A192F] text-white p-6 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 mt-6">
            <div>
              <div className="text-xs font-bold text-[#B38F4F] uppercase tracking-wider">Ready to customize?</div>
              <div className="text-xs text-gray-300 font-light mt-0.5">Connect with Naysa Operations Desk for customized quotes.</div>
            </div>
            <a href="/#contact" className="w-full md:w-auto bg-[#B38F4F] text-[#0A192F] text-xs font-bold uppercase tracking-widest px-6 py-3 rounded hover:bg-white text-center transition-colors">
              Book Protocol
            </a>
          </div>
        </div>

      </div>

      <Footer />
    </main>
  );
}