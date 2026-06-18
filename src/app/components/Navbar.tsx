'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { 
  Send, X, User, Mail, Phone, Users, MapPin, Compass, 
  MessageSquare, Calendar, Plane, Star 
} from 'lucide-react';

// India's Comprehensive Major Travel Destinations Data Array
const indianDestinations = [
  "Agra (Taj Mahal), Uttar Pradesh",
  "Alempey (Alappuzha), Kerala",
  "Amritsar (Golden Temple), Punjab",
  "Andaman & Nicobar Islands",
  "Barkot, Uttarakhand",
  "Bengaluru, Karnataka",
  "Bhimtal, Uttarakhand",
  "Bhopal, Madhya Pradesh",
  "Bhubaneswar, Odisha",
  "Cherrapunji, Meghalaya",
  "Coorg, Karnataka",
  "Dalhousie, Himachal Pradesh",
  "Darjeeling, West Bengal",
  "Dehradun, Uttarakhand",
  "Delhi (NCR)",
  "Dharamshala, Himachal Pradesh",
  "Dwarka, Gujarat",
  "Gangtok, Sikkim",
  "Goa (North & South)",
  "Gokarna, Karnataka",
  "Gulmarg, Jammu & Kashmir",
  "Hampi, Karnataka",
  "Haridwar, Uttarakhand",
  "Hyderabad, Telangana",
  "Jaipur (Pink City), Rajasthan",
  "Jaisalmer, Rajasthan",
  "Jammu, Jammu & Kashmir",
  "Jodhpur, Rajasthan",
  "Kanyakumari, Tamil Nadu",
  "Kashmir Valley",
  "Kedarnath, Uttarakhand",
  "Kerala Backwaters",
  "Khajuraho, Madhya Pradesh",
  "Kochi, Kerala",
  "Kodaikanal, Tamil Nadu",
  "Kolkata, West Bengal",
  "Kovalam, Kerala",
  "Kullu, Himachal Pradesh",
  "Lonavala, Maharashtra",
  "Leh Ladakh",
  "Lakshadweep Islands",
  "Mahabaleshwar, Maharashtra",
  "Manali, Himachal Pradesh",
  "Mandawa, Rajasthan",
  "Matheran, Maharashtra",
  "Mathura & Vrindavan, Uttar Pradesh",
  "Mumbai, Maharashtra",
  "Munnar, Kerala",
  "Mussoorie, Uttarakhand",
  "Nainital, Uttarakhand",
  "Ooty (Udhagamandalam), Tamil Nadu",
  "Pachmarhi, Madhya Pradesh",
  "Pahalgam, Jammu & Kashmir",
  "Pondicherry (Puducherry)",
  "Puri, Odisha",
  "Pushkar, Rajasthan",
  "Rameshwaram, Tamil Nadu",
  "Rishikesh, Uttarakhand",
  "Ranthambore (National Park), Rajasthan",
  "Shillong, Meghalaya",
  "Shimla, Himachal Pradesh",
  "Srinagar, Jammu & Kashmir",
  "Surat, Gujarat",
  "Tirupati, Andhra Pradesh",
  "Udaipur (City of Lakes), Rajasthan",
  "Ujjain, Madhya Pradesh",
  "Varanasi (Kashi), Uttar Pradesh",
  "Varkala, Kerala",
  "Wayanad, Kerala"
];

export default function Navbar() {
  const [imgError, setImgError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Destination Auto-Suggest States
  const [filteredDestinations, setFilteredDestinations] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const [enquiryDetails, setEnquiryDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    paxCount: '2',
    childCount: '0',
    targetDestination: '',
    tourCategory: '',
    travelDate: '',
    durationDays: '5',
    hotelPreference: '4star',
    flightsIncluded: 'no',
    customMessage: ''
  });

  // Handle outside click to collapse destination popup box
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter destinations based on 1 or more characters typing
  const handleDestinationChange = (val: string) => {
    setEnquiryDetails({ ...enquiryDetails, targetDestination: val });
    
    if (val.trim().length >= 1) {
      const filtered = indianDestinations.filter(loc =>
        loc.toLowerCase().includes(val.toLowerCase())
      );
      setFilteredDestinations(filtered);
      setShowSuggestions(true);
    } else {
      setFilteredDestinations([]);
      setShowSuggestions(false);
    }
  };

  const selectDestination = (destination: string) => {
    setEnquiryDetails({ ...enquiryDetails, targetDestination: destination });
    setShowSuggestions(false);
  };

  const triggerComingSoonNotification = (moduleName: string) => {
    toast.custom((t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-[#0A192F] border-2 border-[#B38F4F] shadow-2xl rounded-2xl pointer-events-auto flex ring-1 ring-black ring-opacity-5 p-4`}>
        <div className="flex-1 w-0 justify-center items-center flex gap-3 text-left">
          <div className="w-8 h-8 rounded-full bg-[#B38F4F]/20 border border-[#B38F4F] flex items-center justify-center text-[#B38F4F] text-sm font-bold shrink-0 animate-bounce">
            ✨
          </div>
          <div>
            <p className="text-[10px] font-sans font-bold tracking-widest text-[#B38F4F] uppercase">
              {moduleName} Module
            </p>
            <p className="mt-0.5 text-sm font-sans font-medium text-white">
              A New Experience is Coming Soon!
            </p>
          </div>
        </div>
        <div className="flex border-l border-white/10 pl-2">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="w-full border border-transparent rounded-none rounded-r-lg p-2 flex items-center justify-center text-xs font-bold font-sans text-gray-400 hover:text-white focus:outline-none"
          >
            Dismiss
          </button>
        </div>
      </div>
    ), { duration: 3500 });
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSubmitted(false);
      setEnquiryDetails({
        fullName: '', email: '', phone: '', paxCount: '2', childCount: '0',
        targetDestination: '', tourCategory: '', travelDate: '', durationDays: '5',
        hotelPreference: '4star', flightsIncluded: 'no', customMessage: ''
      });
    }, 2500);
  };

  return (
    <>
      {/* HIGH-STABILITY FIXED NAVIGATION WRAPPER */}
      <nav className="fixed top-0 inset-x-0 h-28 bg-white text-gray-800 z-[50] shadow-sm border-b border-gray-100 backdrop-blur-md flex items-center justify-between px-6 select-none">
        
        {/* Left Segment: Logo */}
        <Link href="/" className="flex items-center gap-4 group shrink-0">
          <div className="relative h-28 w-48 flex items-center justify-center p-0.5 overflow-hidden">
            {!imgError ? (
              <Image 
                src="/finale_NaysaEx_Logo.png?v=2" 
                alt="Naysa Emblem" 
                width={192} 
                height={112}
                className="object-contain w-full h-full group-hover:scale-102 transition-transform duration-300"
                style={{ mixBlendMode: 'multiply' }}
                onError={() => setImgError(true)}
                priority
              />
            ) : (
              <span className="text-3xl font-sans font-bold tracking-tight text-[#B38F4F]">NEH</span>
            )}
          </div>
          <div className="h-12 w-[1px] bg-gray-300"></div>
          <div className="flex flex-col justify-center">
            <span className="text-2xl font-sans font-black text-[#0A192F] tracking-wider uppercase leading-none"></span>
            <span className="text-gray-900 font-black text-[13px] tracking-[0.05em] uppercase mt-1.5 whitespace-nowrap block"></span>
          </div>
        </Link>

        {/* Center Segment: Menu Links */}
        <div className="hidden md:flex items-center gap-8 text-[13px] uppercase tracking-[0.15em] font-bold text-gray-600 font-sans">
          <Link href="/about" className="hover:text-[#B38F4F] transition-colors whitespace-nowrap">About Us</Link>
          <button onClick={() => triggerComingSoonNotification('Blog')} className="hover:text-[#B38F4F] transition-colors whitespace-nowrap focus:outline-none uppercase">Blog</button>
          <button onClick={() => triggerComingSoonNotification('Partner Us')} className="hover:text-[#B38F4F] transition-colors whitespace-nowrap focus:outline-none uppercase">Partner Us</button>
          <button onClick={() => triggerComingSoonNotification('Careers')} className="hover:text-[#B38F4F] transition-colors whitespace-nowrap focus:outline-none uppercase">Careers</button>
          <Link href="/contact-us" className="hover:text-[#B38F4F] transition-colors whitespace-nowrap">Contact Us</Link>
        </div>

        {/* Right Segment: Action Button */}
        <div className="shrink-0">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-black text-xs tracking-widest uppercase group transition-all focus:outline-none whitespace-nowrap font-sans"
          >
            <div className="bg-red-600 text-white p-2.5 rounded-lg group-hover:bg-red-700 shadow-sm transition-colors">
              <Send size={12} className="transform rotate-45" />
            </div>
            <span>Plan My Tour</span>
          </button>
        </div>
      </nav>

      {/* CONTENT BUFFER BLOCK */}
      <div className="h-28 w-full block" />

      {/* ================= MODAL MASTER FOREGROUND LAYER ================= */}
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
                Provide your travel parameters below. Our deployment consultants will compile premium tailored pricing structures.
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
                          <option value="1" className="bg-[#0A192F]">1 Adult (Solo)</option>
                          <option value="2" className="bg-[#0A192F]">2 Adults (Couple)</option>
                          <option value="3-5" className="bg-[#0A192F]">3 - 5 Adults</option>
                          <option value="5-10" className="bg-[#0A192F]">5 - 10 Adults</option>
                          <option value="10+" className="bg-[#0A192F]">10+ Group MICE</option>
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
                          <option value="0" className="bg-[#0A192F]">No Children</option>
                          <option value="1" className="bg-[#0A192F]">1 Child</option>
                          <option value="2+" className="bg-[#0A192F]">2+ Children</option>
                        </select>
                      </div>
                    </div>
                  </div>

                </div>

                {/* RIGHT COLUMN: TRAVEL PARAMETERS & SEGMENTS */}
                <div className="space-y-3">
                  <h4 className="text-[#B38F4F] font-bold uppercase tracking-wider text-[10px] border-l-2 border-[#B38F4F] pl-2 mb-1">3. Destination & Timing</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* DYNAMIC DESTINATION INPUT FIELD WITH SUGGESTION BOX */}
                    <div className="relative" ref={suggestionRef}>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-300 mb-1">Target Destination *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 text-white/40" size={12} />
                        <input 
                          type="text" required 
                          value={enquiryDetails.targetDestination}
                          onChange={(e) => handleDestinationChange(e.target.value)}
                          onFocus={() => enquiryDetails.targetDestination.length >= 1 && setShowSuggestions(true)}
                          className="w-full bg-white/5 border border-white/10 p-2 pl-9 rounded-lg focus:outline-none focus:border-[#B38F4F] focus:bg-white/10 text-white placeholder-white/30 text-xs" 
                          placeholder="Type 1-2 letters (e.g. Goa, Kashmir)" 
                          autoComplete="off"
                        />
                      </div>

                      {/* AUTO SUGGEST FLOATING CONTAINER OVERLAY */}
                      {showSuggestions && filteredDestinations.length > 0 && (
                        <div className="absolute left-0 right-0 top-[52px] bg-[#112240] border border-white/10 rounded-xl max-h-40 overflow-y-auto z-[9999999] shadow-xl text-xs scrollbar-thin scrollbar-thumb-white/10">
                          {filteredDestinations.map((loc, index) => (
                            <button
                              type="button"
                              key={index}
                              onClick={() => selectDestination(loc)}
                              className="w-full text-left px-4 py-2.5 hover:bg-[#B38F4F] hover:text-white transition-colors border-b border-white/5 text-gray-200 last:border-none focus:outline-none truncate"
                            >
                              📍 {loc}
                            </button>
                          ))}
                        </div>
                      )}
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
                          <option value="" className="bg-[#0A192F]">Select Category</option>
                          <option value="Family Holiday" className="bg-[#0A192F]">Family Vacation</option>
                          <option value="Honeymoon" className="bg-[#0A192F]">Honeymoon Package</option>
                          <option value="Corporate MICE" className="bg-[#0A192F]">Corporate Event</option>
                          <option value="Adventure Weekend" className="bg-[#0A192F]">Adventure Tour</option>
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
                          <option value="5star" className="bg-[#0A192F]">Ultra Luxury (5★)</option>
                          <option value="4star" className="bg-[#0A192F]">Premium (4★)</option>
                          <option value="3star" className="bg-[#0A192F]">Standard (3★)</option>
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
                          <option value="no" className="bg-[#0A192F]">Land Package Only</option>
                          <option value="yes" className="bg-[#0A192F]">Yes, Include Flights</option>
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
                    className="w-full bg-[#B38F4F] hover:bg-white hover:text-[#0A192F] text-white font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition-all shadow-md transform active:scale-[0.99] focus:outline-none font-sans"
                  >
                    Confirm Priority Tour Enquiry
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}
    </>
  );
}