'use client';
import React, { useState } from 'react';
import { 
  HeartPulse, Activity, Brain, ShieldAlert, Stethoscope,
  Building2, PhoneCall, FileText, ClipboardList, 
  ShieldCheck, Award, Globe, Hospital, Sparkles, Compass
} from 'lucide-react';

export default function MedicalTourismPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [enquiry, setEnquiry] = useState({
    name: '', country: '', city: '', phone: '', email: '', condition: '', date: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setEnquiry({ name: '', country: '', city: '', phone: '', email: '', condition: '', date: '' });
    }, 3000);
  };

  // Safe Render Map for Treatments
  const treatmentItems = [
    { title: "Cardiology", type: "cardio", color: "bg-red-50 text-red-500 border-red-100" },
    { title: "Orthopedic & Joint", type: "ortho", color: "bg-blue-50 text-blue-500 border-blue-100" },
    { title: "Neurology", type: "neuro", color: "bg-purple-50 text-purple-500 border-purple-100" },
    { title: "Haemato Oncology", type: "haemato", color: "bg-amber-50 text-amber-600 border-amber-100" },
    { title: "Oncology", type: "onco", color: "bg-orange-50 text-orange-500 border-orange-100" },
    { title: "Spine & Scoliosis", type: "spine", color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
    { title: "Paediatric Cardiac", type: "paed", color: "bg-pink-50 text-pink-500 border-pink-100" },
    { title: "Ophthalmology", type: "opthal", color: "bg-teal-50 text-teal-500 border-teal-100" }
  ];

  // Safe Render Map for Milestones Step Nodes
  const journeySteps = [
    { step: "1", name: "Provide Reports", type: "reports" },
    { step: "2", name: "Get Medical Opinions", type: "opinions" },
    { step: "3", name: "Pre-Arrival Plans", type: "plans" },
    { step: "4", name: "Visa Support", type: "visa" },
    { step: "5", name: "Assistance in Care", type: "care" },
    { step: "6", name: "Fly Back & Follow Up", type: "follow" }
  ];

  // Safe Render Map for Hospital Networks
  const hospitalNetworks = [
    { name: 'Artemis Hospital', location: 'Gurugram, Delhi NCR', specialized: 'Oncology & Spine Specialities' },
    { name: 'Fortis Healthcare', location: 'Pan India Presence', specialized: 'Cardiology & Organ Transplants' },
    { name: 'Medanta The Medicity', location: 'Gurugram, Delhi NCR', specialized: 'Neurology & Advanced Diagnostics' },
    { name: 'Apollo Hospitals', location: 'New Delhi & Chennai', specialized: 'Critical Care & Robotic Surgery' },
    { name: 'Max Super Speciality', location: 'Delhi/NCR Regional Network', specialized: 'Bone Marrow & Nephrology Blocks' },
    { name: 'BLK-Max Hospital', location: 'New Delhi, India', specialized: 'Haemato Oncology & BMT Frameworks' }
  ];

  // Safe Render Map for Verified Doctors Panel
  const doctorPanel = [
    { name: "Dr. Manju Aggarwal", role: "Chief of Medical Services & Chairperson", dept: "Nephrology & Renal Transplant Units", center: "Artemis Hospital, Gurugram" },
    { name: "Dr. Lakshmi Kant Tripathi", role: "Chief Director & Head of Department", dept: "Nephrology & Organ Core Loops", center: "Medanta The Medicity, Gurugram" },
    { name: "Dr. Hitesh Garg", role: "Head of Spine & Scoliosis Surgery", dept: "Orthopedics & Advanced Reconstruction", center: "Artemis Hospital, Gurugram" },
    { name: "Dr. Saurabh Chandra", role: "Senior Consultant Specialist", dept: "Neurology & Brain Mapping Analytics", center: "Shalby Sanar International Hospital" }
  ];

  return (
    <main className="min-h-screen bg-[#F4F6F9] text-gray-800 selection:bg-[#B38F4F]/20">
      
      {/* ================= 1. HERO SECTION WITH SIDE-BY-SIDE INTAKE FORM ================= */}
      <section className="relative bg-gradient-to-br from-[#0F2942] via-[#1A3B5C] to-[#0F2942] py-20 px-6 min-h-[90vh] flex items-center">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#B38F4F_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 w-full relative z-10">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            <span className="inline-flex items-center gap-2 bg-[#B38F4F]/20 border border-[#B38F4F] text-white text-[11px] uppercase font-bold tracking-[0.2em] px-4 py-1.5 rounded-md w-fit font-sans">
              <Sparkles size={12} className="text-[#B38F4F]" /> Premium Medical Tourism Network
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-normal text-white tracking-wide leading-tight">
              Trusted Medical <br />
              <span className="text-[#B38F4F] italic font-normal">Tourism Company</span> in India
            </h1>
            <p className="text-gray-200 text-sm md:text-base max-w-xl font-sans font-light leading-relaxed">
              World-class healthcare in India with complete support for international patients from Iraq, Saudi, UAE, Sudan, Ethiopia, Uzbekistan, and beyond.
            </p>
            
            <div className="relative max-w-md w-full pt-2 font-sans">
              <input 
                type="text" 
                placeholder="Search hospitals, doctors, specialties..." 
                className="w-full bg-white text-gray-800 pl-5 pr-12 py-3.5 rounded-full shadow-lg text-xs focus:outline-none border-2 border-transparent focus:border-[#B38F4F]"
              />
              <button className="absolute right-2 top-[14px] bg-[#00A896] hover:bg-[#008F80] text-white p-2.5 rounded-full shadow-sm transition-colors focus:outline-none">
                🔍
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1F4E79] shadow-2xl rounded-2xl p-6 border border-white/10 text-white relative">
            <div className="mb-5 text-center">
              <h3 className="text-2xl font-serif tracking-wide text-white">Need Help?</h3>
              <div className="w-12 h-0.5 bg-[#B38F4F] mx-auto mt-2"></div>
            </div>

            {formSubmitted ? (
              <div className="py-28 text-center space-y-4 font-sans">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-[#B38F4F] text-[#B38F4F] flex items-center justify-center mx-auto text-xl font-bold animate-bounce">✓</div>
                <h4 className="font-bold text-sm text-white uppercase tracking-wider">Request Logs Registered</h4>
                <p className="text-xs text-gray-300 font-light">Our International desk coordinator is reviewing your clinical profile files.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left text-xs font-sans text-gray-800">
                <div>
                  <input type="text" required placeholder="Patient Full Name" value={enquiry.name} onChange={(e) => setEnquiry({...enquiry, name: e.target.value})} className="w-full bg-white border border-transparent p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B38F4F] shadow-inner text-xs" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" required placeholder="Select Country" value={enquiry.country} onChange={(e) => setEnquiry({...enquiry, country: e.target.value})} className="w-full bg-white border border-transparent p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B38F4F] shadow-inner text-xs" />
                  <input type="text" required placeholder="Select City" value={enquiry.city} onChange={(e) => setEnquiry({...enquiry, city: e.target.value})} className="w-full bg-white border border-transparent p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B38F4F] shadow-inner text-xs" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input type="tel" required placeholder="Mobile Number (+91)" value={enquiry.phone} onChange={(e) => setEnquiry({...enquiry, phone: e.target.value})} className="w-full bg-white border border-transparent p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B38F4F] shadow-inner text-xs" />
                  <input type="email" required placeholder="Your Email" value={enquiry.email} onChange={(e) => setEnquiry({...enquiry, email: e.target.value})} className="w-full bg-white border border-transparent p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B38F4F] shadow-inner text-xs" />
                </div>
                <div>
                  <textarea rows={3} required placeholder="Describe the current medical condition..." value={enquiry.condition} onChange={(e) => setEnquiry({...enquiry, condition: e.target.value})} className="w-full bg-white border border-transparent p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B38F4F] shadow-inner text-xs resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-3 items-center">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1 tracking-wider">Date of Birth</label>
                    <input type="date" required value={enquiry.date} onChange={(e) => setEnquiry({...enquiry, date: e.target.value})} className="w-full bg-white border border-transparent p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B38F4F] text-gray-400 cursor-pointer shadow-inner text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1 tracking-wider">Upload Documents</label>
                    <button type="button" className="w-full bg-white/10 hover:bg-white/20 border-2 border-dashed border-white/30 text-white p-2.5 rounded-lg text-xs transition-all font-medium focus:outline-none truncate">
                      📎 Case Files
                    </button>
                  </div>
                </div>
                <button type="submit" className="w-full bg-[#00A896] hover:bg-[#02C39A] text-white font-bold uppercase tracking-widest py-3.5 rounded-lg transition-colors shadow-md mt-2 focus:outline-none">
                  Book Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ================= 2. SPECIALIZED TREATMENTS BLOCK ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-serif text-[#0F2942] tracking-wide mb-2">Specialized Treatments We Offer</h2>
        <p className="text-[#00A896] text-sm font-medium tracking-wider uppercase mb-16 font-sans">World-Class Medical Treatments In India For International Patients</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left font-sans">
          {treatmentItems.map((item, idx) => {
            return (
              <div key={idx} className={`p-5 bg-white rounded-xl border ${item.color} shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 group cursor-pointer`}>
                <div className="p-3 rounded-xl bg-white shadow-sm border border-inherit">
                  {item.type === 'cardio' && <HeartPulse size={24} />}
                  {item.type === 'ortho' && <Activity size={24} />}
                  {item.type === 'neuro' && <Brain size={24} />}
                  {item.type === 'haemato' && <ShieldAlert size={24} />}
                  {item.type === 'onco' && <ShieldAlert size={24} />}
                  {item.type === 'spine' && <Activity size={24} />}
                  {item.type === 'paed' && <HeartPulse size={24} />}
                  {item.type === 'opthal' && <Stethoscope size={24} />}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#0F2942] group-hover:text-[#B38F4F] transition-colors">{item.title}</h4>
                  <div className="flex gap-4 text-[10px] text-gray-400 font-medium uppercase mt-1 tracking-wider">
                    <span>Top Hospitals</span>
                    <span>•</span>
                    <span>Top Doctors</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= 3. HEALTHCARE JOURNEY MILESTONES ================= */}
      <section className="py-20 bg-gradient-to-r from-[#1F4E79] to-[#0F2942] text-white px-6">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-serif tracking-wide">Plan Your Healthcare Journey</h2>
          <p className="text-gray-300 text-xs font-sans uppercase tracking-widest">Honest Guidance, Reliable Support, Seamless Journeys</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 pt-12 font-sans">
            {journeySteps.map((node, i) => {
              return (
                <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-xl text-center space-y-2 hover:border-[#B38F4F] transition-colors">
                  <div className="text-2xl font-black text-[#B38F4F]/40 font-serif">{node.step}</div>
                  <div className="text-[#B38F4F] mx-auto w-fit pb-1">
                    {node.type === 'reports' && <FileText size={18} />}
                    {node.type === 'opinions' && <ClipboardList size={18} />}
                    {node.type === 'plans' && <Compass size={18} />}
                    {node.type === 'visa' && <ShieldCheck size={18} />}
                    {node.type === 'care' && <Building2 size={18} />}
                    {node.type === 'follow' && <Globe size={18} />}
                  </div>
                  <h4 className="font-bold text-xs uppercase tracking-wide text-white leading-tight">{node.name}</h4>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4. HOSPITAL NETWORKS UPGRADED GRID ================= */}
      <section className="py-24 bg-gradient-to-b from-white to-[#F4F6F9] px-6 font-sans">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#B38F4F] font-black block mb-2 font-sans">
            // Accredited Medical Consortiums
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#0F2942] tracking-wide mb-3">
            Our Partner Hospitals in India
          </h2>
          <div className="w-16 h-0.5 bg-[#B38F4F] mx-auto mb-4"></div>
          <p className="text-xs text-gray-500 max-w-md mx-auto mb-16 font-sans font-light leading-relaxed">
            Direct operational integration with top-tier JCI & NABH accredited clinical infrastructures across major Indian healthcare hubs.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {hospitalNetworks.map((hosp, idx) => (
              <div 
                key={idx} 
                className="group relative bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-left overflow-hidden h-48 border-b-4 hover:border-b-[#B38F4F]"
              >
                <div className="absolute -right-4 -bottom-4 text-gray-50 opacity-40 group-hover:opacity-100 transition-opacity group-hover:text-amber-50/50 pointer-events-none">
                  <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                    <polyline points="17 21 17 13 7 13 7 21"></polyline>
                    <polyline points="7 3 7 8 15 8"></polyline>
                  </svg>
                </div>

                <div className="space-y-2 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#1F4E79]/5 border border-[#1F4E79]/10 flex items-center justify-center text-[#1F4E79] font-black text-xs group-hover:bg-[#1F4E79] group-hover:text-white transition-all duration-300 shadow-sm">
                      🏥
                    </div>
                    <span className="text-[9px] font-black tracking-widest text-[#B38F4F] bg-[#FAF9F5] px-2.5 py-1 rounded border border-gray-100 uppercase">
                      Top Tier
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-[#0F2942] pt-2 tracking-wide group-hover:text-[#B38F4F] transition-colors">
                    {hosp.name}
                  </h3>
                  <p className="text-[11px] text-gray-400 font-sans font-light flex items-center gap-1">
                    📍 {hosp.location}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] font-medium tracking-wide text-gray-500 font-sans relative z-10">
                  <span className="text-gray-400 font-light truncate max-w-[200px]">{hosp.specialized}</span>
                  <span className="text-[#00A896] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-0.5 shrink-0">
                    Verified →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. HIGHLY EXPERIENCED DOCTORS PANEL ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-serif text-[#0F2942] tracking-wide mb-3">Know the Leading Doctors & Specialties</h2>
        <div className="w-16 h-0.5 bg-[#B38F4F] mx-auto mb-16"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left font-sans">
          {doctorPanel.map((doctor, index) => (
            <div key={index} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all p-5 space-y-4 flex flex-col justify-between border-t-4 border-t-[#1F4E79]">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1F4E79]/10 text-[#1F4E79] border border-[#1F4E79]/20 flex items-center justify-center text-lg shrink-0">
                    👨‍⚕️
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#0F2942] tracking-wide leading-tight uppercase">{doctor.name}</h4>
                    <p className="text-[10px] text-gray-400 font-medium pt-0.5 flex items-center gap-1">
                      <Hospital size={10} className="text-[#B38F4F]" /> {doctor.center}
                    </p>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-gray-100 pt-1"></div>

                <div className="space-y-2 pt-1">
                  <div className="flex gap-2 items-start">
                    <Award size={12} className="text-[#B38F4F] mt-0.5 shrink-0" />
                    <p className="text-[11px] text-gray-700 font-medium leading-tight">{doctor.role}</p>
                  </div>
                  <div className="flex gap-2 items-start">
                    <Stethoscope size={12} className="text-gray-400 mt-0.5 shrink-0" />
                    <p className="text-[10px] text-gray-500 font-light leading-relaxed">{doctor.dept}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-1.5 text-[9px] font-black tracking-widest text-[#B38F4F] uppercase border-t border-gray-50 bg-[#FAF9F5] p-2 rounded-lg justify-center">
                <Globe size={10} /> Verified International Panelist
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}