'use client';
import React, { useState } from 'react';
import { Hotel, Briefcase, PlusCircle, Compass, ShieldCheck, Star, MapPin, Search, X, User, Mail, Phone, Users, Hospital } from 'lucide-react';
import Link from 'next/link';

const destinationCategories = {
  'All Stays': [
    { title: "Andaman & Nicobar", subtitle: "Palace Beach Retreat", region: "Andaman Islands", img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80", tag: "Social & Wedding", rating: "5.0 (24)", price: "₹45,000" },
    { title: "Goa Beachfront", subtitle: "Luxury Resort Offsite", region: "South Goa", img: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&auto=format&fit=crop&q=80", tag: "Corporate Retreat", rating: "4.9 (32)", price: "₹28,000" },
    { title: "Jaipur Heritage", subtitle: "Royal Palace Protocol", region: "Rajasthan", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&auto=format&fit=crop&q=80", tag: "Corporate MICE", rating: "4.8 (15)", price: "₹35,000" },
    { title: "Jodhpur Desert", subtitle: "Marwar Luxury Camps", region: "Rajasthan", img: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=600&auto=format&fit=crop&q=80", tag: "Social & Wedding", rating: "4.9 (19)", price: "₹38,000" }
  ],
  'Corporate MICE': [
    { title: "Goa Beachfront", subtitle: "Luxury Resort Offsite", region: "South Goa", img: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&auto=format&fit=crop&q=80", tag: "Corporate Retreat", rating: "4.9 (32)", price: "₹28,000" },
    { title: "Jaipur Heritage", subtitle: "Royal Palace Protocol", region: "Rajasthan", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&auto=format&fit=crop&q=80", tag: "Corporate MICE", rating: "4.8 (15)", price: "₹35,000" },
    { title: "Shimla Sanctuary", subtitle: "Himalayan Ridge Offsite", region: "Himachal Pradesh", img: "https://images.unsplash.com/photo-1562673005-7693bd6d6e54?w=600&auto=format&fit=crop&q=80", tag: "Corporate MICE", rating: "4.7 (28)", price: "₹32,000" }
  ],
  'Leisure & Weddings': [
    { title: "Andaman & Nicobar", subtitle: "Palace Beach Retreat", region: "Andaman Islands", img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80", tag: "Social & Wedding", rating: "5.0 (24)", price: "₹45,000" },
    { title: "Udaipur Palace", subtitle: "Mewar Royal Weddings", region: "Rajasthan", img: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600&auto=format&fit=crop&q=80", tag: "Social & Wedding", rating: "5.0 (41)", price: "₹65,000" },
    { title: "Jodhpur Desert", subtitle: "Marwar Luxury Camps", region: "Rajasthan", img: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=600&auto=format&fit=crop&q=80", tag: "Social & Wedding", rating: "4.9 (19)", price: "₹38,000" }
  ]
};

const partnerLogos = ["Taj Hotels", "Oberoi", "The Leela", "Four Seasons", "Aman Resorts"];

export default function Services() {
  const [activeTab, setActiveTab] = useState<keyof typeof destinationCategories>('All Stays');
  
  // Console Fields State
  const [searchConsole, setSearchConsole] = useState({
    destination: '',
    category: '',
    priceRange: '',
    dateRange: ''
  });

  // Modal Control States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [personalDetails, setPersonalDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    paxCount: '1'
  });

  // Open Glass Modal Trigger after capturing parameters
  const handlePlanNowTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSubmitted(false);
      // Reset State
      setPersonalDetails({ fullName: '', email: '', phone: '', paxCount: '1' });
    }, 2500);
  };

  return (
    <div className="bg-white font-sans antialiased text-gray-800 relative">
      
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
              { icon: Hotel, title: "Hotel Bookings", desc: "Discover opulent palace retreats and luxury stays.", link: null },
              { icon: Briefcase, title: "Corporate Offsite", desc: "Elevate your corporate blueprints with smart logistics.", link: null },
              { icon: Hospital, title: "Medical Tourism", desc: "Seamless domestic medical travel with elite executive concierge logistics.", link: "/medical-tourism" },
              { icon: Compass, title: "Limousine Service", desc: "Bespoke chauffeured transit networks at your disposal.", link: null },
              { icon: ShieldCheck, title: "Holiday Packages", desc: "Embrace curated exotic vacations engineered flawlessly.", link: null }
            ].map((item, idx) => {
              const Icon = item.icon;
              const CardContent = (
                <div className="bg-white border-t-4 border-[#B38F4F] p-6 rounded-b-xl shadow-sm text-center flex flex-col items-center group hover:shadow-md transition-all h-full">
                  <div className="text-[#B38F4F] mb-4 group-hover:scale-110 transition-transform"><Icon size={28} /></div>
                  <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#0A192F] mb-2">{item.title}</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">{item.desc}</p>
                </div>
              );

              return item.link ? (
                <Link key={idx} href={item.link} className="block cursor-pointer">
                  {CardContent}
                </Link>
              ) : (
                <div key={idx}>{CardContent}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: DESTINATIONS WITH FILLABLE CONSOLE & GLASS POP-UP ELEMENT */}
      <section id="destinations" className="py-24 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[10px] tracking-[0.25em] font-black uppercase text-gray-400 block mb-1">// Ready to explore new list?</span>
              <h2 className="text-5xl font-serif font-normal text-gray-900 leading-none">
                Pick the <span className="text-[#B38F4F] italic">Place</span>
              </h2>
            </div>
            <p className="text-gray-500 text-xs md:text-sm max-w-md font-light leading-relaxed">
              We have curated great options for everyone and every style. Sync with your travel buddies and find your next unforgettable journey.
            </p>
          </div>

          {/* Interactive Input Dashboard Form Wireframe */}
          <form onSubmit={handlePlanNowTrigger} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm mb-12 flex flex-col lg:flex-row items-center gap-4 justify-between">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full text-left">
              
              <div className="border-r border-gray-100 px-2">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider block">Destination</span>
                <select 
                  required
                  value={searchConsole.destination}
                  onChange={(e) => setSearchConsole({...searchConsole, destination: e.target.value})}
                  className="text-xs font-bold text-gray-800 bg-transparent outline-none mt-1.5 w-full cursor-pointer focus:text-[#B38F4F]"
                >
                  <option value="">Select location</option>
                  <option value="Goa Suite">Goa (South & North)</option>
                  <option value="Rajasthan Heritage">Rajasthan (Jaipur/Udaipur/Jodhpur)</option>
                  <option value="Himachal Ridge">Himachal Pradesh (Shimla/Manali)</option>
                  <option value="Andaman Islands">Andaman Islands (Port Blair)</option>
                  <option value="Uttarakhand Hills">Uttarakhand Hideaways</option>
                </select>
              </div>

              <div className="border-r border-gray-100 px-2">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider block">Category</span>
                <select 
                  required
                  value={searchConsole.category}
                  onChange={(e) => setSearchConsole({...searchConsole, category: e.target.value})}
                  className="text-xs font-bold text-gray-800 bg-transparent outline-none mt-1.5 w-full cursor-pointer focus:text-[#B38F4F]"
                >
                  <option value="">Select type</option>
                  <option value="Corporate MICE">Corporate MICE & Offsites</option>
                  <option value="Executive Retreats">Executive Retreats</option>
                  <option value="Luxury Weddings">Social & Luxury Weddings</option>
                  <option value="Bespoke Vacations">Bespoke Holiday Packages</option>
                </select>
              </div>

              <div className="border-r border-gray-100 px-2">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider block">Price Range</span>
                <select 
                  required
                  value={searchConsole.priceRange}
                  onChange={(e) => setSearchConsole({...searchConsole, priceRange: e.target.value})}
                  className="text-xs font-bold text-gray-800 bg-transparent outline-none mt-1.5 w-full cursor-pointer focus:text-[#B38F4F]"
                >
                  <option value="">Select range budget</option>
                  <option value="₹20,000 - ₹35,000 /Pax">₹20,000 - ₹35,000 /Pax</option>
                  <option value="₹35,000 - ₹50,000 /Pax">₹35,000 - ₹50,000 /Pax</option>
                  <option value="₹50,000+ /Pax (Luxury Custom)">₹50,000+ /Pax (Luxury Custom)</option>
                </select>
              </div>

              <div className="px-2">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider block">Date Range</span>
                <input 
                  required
                  type="date"
                  value={searchConsole.dateRange}
                  onChange={(e) => setSearchConsole({...searchConsole, dateRange: e.target.value})}
                  className="text-xs font-bold text-gray-800 bg-transparent outline-none mt-1 w-full cursor-pointer focus:text-[#B38F4F]"
                />
              </div>

            </div>
            <button type="submit" className="w-full lg:w-auto bg-[#0A192F] text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-[#B38F4F] transition-colors shrink-0 shadow-sm">
              <span>Plan Now</span> <Search size={14} />
            </button>
          </form>

          {/* Symmetrical Inline Categories Selector Tabs */}
          <div className="flex justify-center gap-6 mb-12 border-b border-gray-200 pb-3 text-xs font-bold uppercase tracking-widest">
            {(Object.keys(destinationCategories) as Array<keyof typeof destinationCategories>).map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 transition-all ${activeTab === tab ? 'text-[#B38F4F] border-b-2 border-[#B38F4F]' : 'text-gray-400 hover:text-gray-900'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Cards Portfolio Stream */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinationCategories[activeTab].map((dest, i) => (
              <Link href="/domestic-tours" key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 flex flex-col h-full transition-all duration-300">
                <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                  <img src={dest.img} alt={dest.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#0A192F] text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {dest.tag}
                  </span>
                  <span className="absolute top-3 right-3 bg-[#0A192F] text-white text-[9px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
                    <Star size={10} fill="#B38F4F" className="text-[#B38F4F]" /> {dest.rating}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h4 className="font-serif text-xl font-bold text-[#0A192F] leading-tight mb-1">{dest.title}</h4>
                    <p className="text-[11px] text-gray-400 font-light mb-3">{dest.subtitle}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={12} className="text-[#B38F4F]" /> <span>{dest.region}, India</span>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 pt-4 mt-4 flex items-center justify-between text-xs font-bold">
                    <span className="text-gray-400 font-normal">Est. Cost:</span>
                    <span className="text-[#0A192F] text-sm font-black tracking-wide">{dest.price}/Pax</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ULTRA-PREMIUM WATERY TRANSPARENT GLASSMORPHISM MODAL POP-UP */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300">
          
          {/* Blur Overlay Shield Backdrop */}
          <div 
            className="absolute inset-0 bg-[#0A192F]/40 backdrop-blur-md transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />
          
          {/* Core Glassmorphic Form Card Body */}
          <div className="relative bg-white/20 backdrop-blur-2xl border border-white/30 w-full max-w-lg rounded-3xl p-6 md:p-8 shadow-2xl text-left transform transition-all duration-300 animate-in fade-in zoom-in-95 text-white">
            
            {/* Close Button Anchor */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white rounded-full p-1.5 transition-colors"
            >
              <X size={16} />
            </button>

            {/* Modal Head Header */}
            <div className="mb-6">
              <span className="bg-[#B38F4F] text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md inline-block mb-2">
                Naysa Execution Suite
              </span>
              <h3 className="text-2xl font-serif font-bold text-white tracking-wide">
                Complete Your Booking Protocol
              </h3>
              <p className="text-gray-200 text-xs mt-1 font-light">
                Please provide elite deployment credentials to verify your travel coordinates.
              </p>
            </div>

            {/* Live Parameter Summary Data Box */}
            <div className="bg-black/20 border border-white/10 rounded-xl p-3.5 mb-6 text-xs space-y-1.5 backdrop-blur-sm">
              <div className="text-[9px] uppercase font-black tracking-wider text-[#B38F4F]">Selected Itinerary Details</div>
              <div className="grid grid-cols-2 gap-2 text-gray-200">
                <div><span className="text-white/60 font-medium">Target:</span> {searchConsole.destination}</div>
                <div><span className="text-white/60 font-medium">Profile:</span> {searchConsole.category}</div>
                <div><span className="text-white/60 font-medium">Budget:</span> {searchConsole.priceRange}</div>
                <div><span className="text-white/60 font-medium">Date:</span> {searchConsole.dateRange}</div>
              </div>
            </div>

            {/* Dynamic Form Controller Layer */}
            {isSubmitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-xl font-bold animate-bounce">✓</div>
                <h4 className="font-bold text-base text-white">Itinerary Details Secured!</h4>
                <p className="text-xs text-gray-200 font-light">Naysa transit desk is aligning coordinates. Callback within 15 mins.</p>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="space-y-4 text-xs">
                
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-gray-200 mb-1">Full Corporate Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 text-white/50" size={14} />
                    <input 
                      type="text" 
                      required 
                      value={personalDetails.fullName}
                      onChange={(e) => setPersonalDetails({...personalDetails, fullName: e.target.value})}
                      className="w-full bg-white/10 border border-white/20 p-3 pl-9 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] focus:bg-white/20 text-white placeholder-white/40" 
                      placeholder="e.g. Vikas Sharma" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-gray-200 mb-1">Work Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 text-white/50" size={14} />
                      <input 
                        type="email" 
                        required 
                        value={personalDetails.email}
                        onChange={(e) => setPersonalDetails({...personalDetails, email: e.target.value})}
                        className="w-full bg-white/10 border border-white/20 p-3 pl-9 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] focus:bg-white/20 text-white placeholder-white/40" 
                        placeholder="name@company.com" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-gray-200 mb-1">Contact Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 text-white/50" size={14} />
                      <input 
                        type="tel" 
                        required 
                        value={personalDetails.phone}
                        onChange={(e) => setPersonalDetails({...personalDetails, phone: e.target.value})}
                        className="w-full bg-white/10 border border-white/20 p-3 pl-9 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] focus:bg-white/20 text-white placeholder-white/40" 
                        placeholder="Mobile Number" 
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-gray-200 mb-1">Total Expected Guests (PAX) *</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3.5 text-white/50" size={14} />
                    <select 
                      value={personalDetails.paxCount}
                      onChange={(e) => setPersonalDetails({...personalDetails, paxCount: e.target.value})}
                      className="w-full bg-white/10 border border-white/20 p-3 pl-9 rounded-xl text-sm focus:outline-none focus:border-[#B38F4F] focus:bg-white/20 text-white cursor-pointer"
                    >
                      <option value="1" className="text-gray-900">1 Person (Individual Stay)</option>
                      <option value="2-5" className="text-gray-900">2 - 5 Persons (Family/Executive Group)</option>
                      <option value="5-15" className="text-gray-900">5 - 15 Persons (Small Delegation)</option>
                      <option value="15-50" className="text-gray-900">15 - 50 Persons (Team Building / MICE)</option>
                      <option value="50+" className="text-gray-900">50+ Persons (Large Scale Event)</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#B38F4F] hover:bg-[#0A192F] text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-md mt-2 transform active:scale-[0.99]"
                >
                  Confirm Priority Allocation Call
                </button>

              </form>
            )}

          </div>
        </div>
      )}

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
          <button type="submit" className="w-full bg-[#0A192F] hover:bg-[#B38F4F] text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-colors shadow-md">
            Submit Consultation Request
          </button>
        </form>
      </section>

    </div>
  );
}