'use client';
import React, { useState, useEffect, useRef } from 'react';
import { 
  Check, X, Calendar, Compass, Shield, Award, Send, User, Mail, 
  Phone, MessageSquare, Users, MapPin, Plane, Star 
} from 'lucide-react';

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
    img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&auto=format&fit=crop&q=80",
    highlights: ["Amber Fort Jeep Elephant Safari", "Hawa Mahal Photography Session", "Chokhi Dhani Ethnic Experience", "City Palace Museum Guided Walk"],
    inclusions: ["Heritage Style 4-Star Hotel", "All Intercity Transfers by Sedan", "Traditional Welcome Protocol", "Daily Breakfast & Dinner Suites"]
  }
];

export default function DomesticToursPage() {
  const [activeTour, setActiveTour] = useState(domesticDestinations[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Industry Standard Full-Fledge Intake State (Same as Navbar Plan My Tour)
  const [enquiryDetails, setEnquiryDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    paxCount: '2',
    childCount: '0',
    targetDestination: '',
    tourCategory: 'Family Holiday',
    travelDate: '',
    durationDays: '5',
    hotelPreference: '4star',
    flightsIncluded: 'no',
    customMessage: ''
  });

  // Open modal and pre-fill the selected active tour title as destination
  const handleOpenBooking = () => {
    setEnquiryDetails(prev => ({
      ...prev,
      targetDestination: activeTour.title
    }));
    setIsModalOpen(true);
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSubmitted(false);
      setEnquiryDetails({
        fullName: '', email: '', phone: '', paxCount: '2', childCount: '0',
        targetDestination: '', tourCategory: 'Family Holiday', travelDate: '', durationDays: '5',
        hotelPreference: '4star', flightsIncluded: 'no', customMessage: ''
      });
    }, 2500);
  };

  return (
    <main className="min-h-screen bg-white text-gray-800 font-sans antialiased relative">
      
      {/* ================= HEADER HERO BANNER ================= */}
      <div className="bg-[#FAF9F5] border-b border-gray-100 py-16 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <span className="bg-[#B38F4F] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block mb-3">
            Domestic Destinations Suite
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-normal text-[#0A192F] uppercase tracking-tight">
            Affordable Domestic Tour Packages from Delhi
          </h1>
          <p className="text-gray-500 text-sm md:text-base font-light mt-3 max-w-2xl mx-auto leading-relaxed">
            Find out the travel where attractive domestic packages can save pretty good travel budget for you to cherish the luxury experience.
          </p>
        </div>
      </div>

      {/* ================= MAIN CONTENT SPLIT LAYOUT GRID ================= */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: MODULE SELECTION TABS */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs uppercase font-black tracking-widest text-gray-400 mb-2">Select Your Module</h3>
          {domesticDestinations.map((tour) => (
            <button
              key={tour.id}
              onClick={() => setActiveTour(tour)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 focus:outline-none ${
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

          {/* Core Trust Factors Under Sidebar */}
          <div className="pt-6 border-t border-gray-100 space-y-4">
            <div className="flex gap-3 items-start text-xs text-gray-600">
              <Shield size={16} className="text-[#B38F4F] mt-0.5 shrink-0" />
              <div><strong>Hassle-Free Itinerary:</strong> Managed meticulously by local expert coordinators.</div>
            </div>
            <div className="flex gap-3 items-start text-xs text-gray-600">
              <Award size={16} className="text-[#B38F4F] mt-0.5 shrink-0" />
              <div><strong>Affordable Luxury:</strong> Clean 3-Star accommodations with maximum cost efficiency.</div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ACTIVE PLAN VIEWER */}
        <div className="lg:col-span-8 space-y-8 border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm bg-white">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif font-normal text-[#0A192F] tracking-tight">{activeTour.title}</h2>
            <p className="text-[#B38F4F] text-sm font-light italic">{activeTour.tagline}</p>
          </div>

          {/* Main Package Hero Frame */}
          <div className="h-64 md:h-80 rounded-xl overflow-hidden bg-gray-100 shadow-inner">
            <img src={activeTour.img} alt={activeTour.title} className="w-full h-full object-cover" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Highlights Node */}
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

            {/* Inclusions Matrix */}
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

          {/* CTA STRIP: "Book Your Holiday" */}
          <div className="bg-[#0A192F] text-white p-6 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 mt-6">
            <div>
              <div className="text-xs font-bold text-[#B38F4F] uppercase tracking-wider">Ready to customize?</div>
              <div className="text-xs text-gray-300 font-light mt-0.5">Connect with Naysa Operations Desk for customized quotes.</div>
            </div>
            <button 
              onClick={handleOpenBooking}
              className="w-full md:w-auto bg-[#B38F4F] hover:bg-white text-[#0A192F] text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-lg text-center transition-all shadow-md active:scale-95"
            >
              Book Your Holiday
            </button>
          </div>

        </div>

      </div>

      {/* ================= OVERLAY: FULL-FLEDGE TRAVEL INDUSTRY INTENSIVE MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setIsModalOpen(false)} />
          
          <div className="relative bg-[#0A192F] border border-white/20 w-full max-w-3xl rounded-2xl p-5 md:p-6 shadow-2xl text-left my-auto transform transition-all duration-300 scale-100 text-white overflow-hidden font-sans z-[1000000]">
            
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-1.5 transition-colors focus:outline-none z-20"
            >
              <X size={14} />
            </button>

            <div className="mb-4 border-b border-white/10 pb-3">
              <span className="bg-[#B38F4F] text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded inline-block mb-1">
                Naysa Custom Curation Desk
              </span>
              <h3 className="text-xl md:text-2xl font-serif font-normal text-white tracking-wide">
                Plan Your Custom Itinerary
              </h3>
              <p className="text-gray-300 text-[11px] font-light mt-0.5">
                Provide your travel layout preferences below. Our deployment consultants will compile custom tailored pricing structures.
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-lg font-bold animate-pulse">✓</div>
                <h4 className="font-bold text-base text-white">Tour Requirement Files Logged!</h4>
                <p className="text-xs text-gray-300 font-light">Your customized allocation data is now under active blueprint review loops.</p>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-[11px]">
                
                {/* LEFT COLUMN: CONTACT & GENERAL INFO */}
                <div className="space-y-3">
                  <h4 className="text-[#B38F4F] font-bold uppercase tracking-wider text-[10px] border-l-2 border-[#B38F4F] pl-2 mb-1">1. Personal Coordinates</h4>
                  
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 text-white/40" size={12} />
                      <input 
                        type="text" required value={enquiryDetails.fullName}
                        onChange={(e) => setEnquiryDetails({...enquiryDetails, fullName: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30 text-xs" 
                        placeholder="Enter lead passenger name" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <input 
                          type="email" required value={enquiryDetails.email}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, email: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30 text-xs" 
                          placeholder="name@domain.com" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Contact Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <input 
                          type="tel" required value={enquiryDetails.phone}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, phone: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30 text-xs" 
                          placeholder="Mobile with country code" 
                        />
                      </div>
                    </div>
                  </div>

                  <h4 className="text-[#B38F4F] font-bold uppercase tracking-wider text-[10px] border-l-2 border-[#B38F4F] pl-2 pt-1 mb-1">2. Group Composition</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Adult Passengers *</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <select 
                          value={enquiryDetails.paxCount}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, paxCount: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-[#112240] text-white cursor-pointer text-xs"
                        >
                          <option value="1">1 Adult (Solo)</option>
                          <option value="2">2 Adults (Couple)</option>
                          <option value="3-5">3 - 5 Adults</option>
                          <option value="5-10">5 - 10 Adults</option>
                          <option value="10+">10+ Group MICE</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Children (0-12 Yrs)</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <select 
                          value={enquiryDetails.childCount}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, childCount: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-[#112240] text-white cursor-pointer text-xs"
                        >
                          <option value="0">No Children</option>
                          <option value="1">1 Child</option>
                          <option value="2+">2+ Children</option>
                        </select>
                      </div>
                    </div>
                  </div>

                </div>

                {/* RIGHT COLUMN: TRAVEL PARAMETERS & SEGMENTS */}
                <div className="space-y-3">
                  <h4 className="text-[#B38F4F] font-bold uppercase tracking-wider text-[10px] border-l-2 border-[#B38F4F] pl-2 mb-1">3. Destination & Timing</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Target Destination *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <input 
                          type="text" required value={enquiryDetails.targetDestination}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, targetDestination: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30 text-xs" 
                          placeholder="Target Destination" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Tour Category *</label>
                      <div className="relative">
                        <Compass className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <select 
                          required value={enquiryDetails.tourCategory}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, tourCategory: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-[#112240] text-white cursor-pointer text-xs"
                        >
                          <option value="Family Holiday">Family Vacation</option>
                          <option value="Honeymoon">Honeymoon Package</option>
                          <option value="Corporate MICE">Corporate Event</option>
                          <option value="Adventure Weekend">Adventure Tour</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Travel Date *</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <input 
                          type="date" required value={enquiryDetails.travelDate}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, travelDate: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white cursor-pointer text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Nights *</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <input 
                          type="number" required min={1} max={30} value={enquiryDetails.durationDays}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, durationDays: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white text-xs" 
                          placeholder="Nights" 
                        />
                      </div>
                    </div>
                  </div>

                  <h4 className="text-[#B38F4F] font-bold uppercase tracking-wider text-[10px] border-l-2 border-[#B38F4F] pl-2 pt-1 mb-1">4. Comfort Selection</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Hotel Rating *</label>
                      <div className="relative">
                        <Star className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <select 
                          value={enquiryDetails.hotelPreference}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, hotelPreference: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-[#112240] text-white cursor-pointer text-xs"
                        >
                          <option value="5star">Ultra Luxury (5★)</option>
                          <option value="4star">Premium (4★)</option>
                          <option value="3star">Standard (3★)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Include Flights? *</label>
                      <div className="relative">
                        <Plane className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <select 
                          value={enquiryDetails.flightsIncluded}
                          onChange={(e) => setEnquiryDetails({...enquiryDetails, flightsIncluded: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-[#112240] text-white cursor-pointer text-xs"
                        >
                          <option value="no">Land Package Only</option>
                          <option value="yes">Yes, Include Flights</option>
                        </select>
                      </div>
                    </div>
                  </div>

                </div>

                {/* BOTTOM REQS & ACTION BUTTON */}
                <div className="md:col-span-2 pt-1">
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Specific Requirements / Sightseeing Preferences</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-2.5 text-white/40" size={12} />
                    <textarea 
                      rows={2} value={enquiryDetails.customMessage}
                      onChange={(e) => setEnquiryDetails({...enquiryDetails, customMessage: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30 resize-none text-xs" 
                      placeholder="Specify SUV vehicles, specific sightseeing points, meal plans or extra amenities..."
                    />
                  </div>
                </div>

                <div className="md:col-span-2 pt-1">
                  <button 
                    type="submit" 
                    className="w-full bg-[#B38F4F] hover:bg-white hover:text-[#0A192F] text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-md transform active:scale-[0.99] focus:outline-none font-sans"
                  >
                    Confirm Priority Tour Enquiry
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </main>
  );
}