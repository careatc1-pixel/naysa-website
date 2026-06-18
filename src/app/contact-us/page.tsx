"use client";
import React, { useState } from "react";
import {
  Phone,
  Mail,
  Building2,
  ShieldCheck,
  Award,
  Globe,
  Send,
  MessageSquare,
  User,
  CheckCircle2,
} from "lucide-react";

export default function ContactUsPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-[#FAF9F5] text-gray-800 font-sans selection:bg-[#B38F4F]/20 relative">
      {/* ================= HERO BRAND HEADER ================= */}
      <section className="bg-gradient-to-br from-[#0A192F] to-[#112240] text-white py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#B38F4F_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <span className="bg-[#B38F4F]/20 border border-[#B38F4F] text-[#B38F4F] text-[10px] font-black uppercase tracking-[0.25em] px-4 py-1.5 rounded-full inline-block">
            Global Concierge Network
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-normal tracking-wide text-white">
            Connect With{" "}
            <span className="text-[#B38F4F] italic">Our Experts</span>
          </h1>
          <p className="text-gray-300 text-xs md:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Reach out to Naysa Excursions & Hospitality desk. Whether planning a
            bespoke holiday or coordinating premium medical workflows, our team
            handles logistics flawlessly.
          </p>
        </div>
      </section>

      {/* ================= TWO-COLUMN HIGH-CLASS MAIN CONTENT GRID ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* LEFT BLOCK: PREMIUM CORPORATE COORDINATES (5 COLUMNS) */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-serif text-[#0A192F] tracking-wide">
                Corporate Headquarters
              </h2>
              <div className="w-12 h-0.5 bg-[#B38F4F]"></div>
              <p className="text-gray-400 text-xs font-light leading-relaxed">
                Our central operations coordinates are active 24/7 for premium
                international panel allocations and travel itinerary curations.
              </p>
            </div>

            {/* Communication Vector Cards */}
            <div className="space-y-4">
              {/* Voice Card */}
              <a
                href="tel:+9184474720232"
                className="flex items-center gap-5 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-[#B38F4F]/30 transition-all group"
              >
                <div className="p-3.5 rounded-xl bg-[#0A192F]/5 text-[#0A192F] group-hover:bg-[#0A192F] group-hover:text-white transition-all shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Voice Channels
                  </h4>
                  <p className="text-sm font-semibold text-[#0A192F] mt-1">
                    +91 84474720232
                  </p>
                </div>
              </a>

              {/* Email Card (Completely Extended No-Wrap) */}
              <a
                href="mailto:hthakkar@naysaexcursions.com"
                className="flex items-center gap-5 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-[#B38F4F]/30 transition-all group min-w-0"
              >
                <div className="p-3.5 rounded-xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-all shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Corporate Desk Mail
                  </h4>
                  <p className="text-sm font-semibold text-[#0A192F] mt-1 whitespace-nowrap">
                    hthakkar@naysaexcursions.com
                  </p>
                </div>
              </a>

              {/* Base Location Card */}
              <div className="flex items-start gap-5 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                <div className="p-3.5 rounded-xl bg-amber-50 text-[#B38F4F] group-hover:bg-[#B38F4F] group-hover:text-white transition-all shrink-0">
                  <Building2 size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Registered Operations Base
                  </h4>
                  <p className="text-xs font-bold text-[#0A192F] mt-1 uppercase tracking-wide">
                    Delhi NCR Business Node
                  </p>
                  <p className="text-xs text-gray-500 font-light mt-1 leading-relaxed">
                    Petronas Tower, Omaxe Heights, Sector 86, Faridabad -
                    121002, India
                  </p>
                </div>
              </div>
            </div>

            {/* Compliance Badges Row */}
            <div className="pt-4 border-t border-gray-200/60 grid grid-cols-3 gap-4 text-center">
              <div className="space-y-1">
                <ShieldCheck size={20} className="mx-auto text-emerald-500" />
                <p className="text-[9px] font-black tracking-wider text-gray-400 uppercase">
                  100% Trusted
                </p>
              </div>
              <div className="space-y-1">
                <Award size={20} className="mx-auto text-[#B38F4F]" />
                <p className="text-[9px] font-black tracking-wider text-gray-400 uppercase">
                  Elite Quality
                </p>
              </div>
              <div className="space-y-1">
                <Globe size={20} className="mx-auto text-blue-500" />
                <p className="text-[9px] font-black tracking-wider text-gray-400 uppercase">
                  Global Sync
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT BLOCK: HIGH-CLASS MINIMALIST INTAKE FORM (7 COLUMNS) */}
          <div className="lg:col-span-7 bg-white shadow-xl border border-gray-100/80 rounded-3xl p-6 md:p-10 relative">
            {formSubmitted ? (
              <div className="py-32 text-center space-y-4 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-500 text-emerald-500 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-xl font-serif text-[#0A192F]">
                  Message Securely Dispatched
                </h3>
                <p className="text-xs text-gray-400 font-sans font-light max-w-sm mx-auto">
                  Your communication matrix token has been allocated to a
                  concierge supervisor. Expect a status update loop shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleFormSubmit}
                className="space-y-6 text-xs font-sans text-gray-700"
              >
                <div className="border-b border-gray-100 pb-4 mb-2">
                  <h3 className="text-lg font-bold text-[#0A192F] uppercase tracking-wide">
                    Transmit Secure Message
                  </h3>
                  <p className="text-gray-400 text-[11px] font-light mt-0.5">
                    Fill out your message intent below for structured priority
                    review routing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 tracking-wider">
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <User
                        className="absolute left-3.5 top-3.5 text-gray-300"
                        size={14}
                      />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-gray-50/60 border border-gray-200/80 p-3.5 pl-10 rounded-xl focus:outline-none focus:border-[#B38F4F] focus:bg-white text-gray-800 text-xs transition-colors shadow-inner"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 tracking-wider">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3.5 top-3.5 text-gray-300"
                        size={14}
                      />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-gray-50/60 border border-gray-200/80 p-3.5 pl-10 rounded-xl focus:outline-none focus:border-[#B38F4F] focus:bg-white text-gray-800 text-xs transition-colors shadow-inner"
                        placeholder="name@domain.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 tracking-wider">
                      Contact Number *
                    </label>
                    <div className="relative">
                      <Phone
                        className="absolute left-3.5 top-3.5 text-gray-300"
                        size={14}
                      />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-gray-50/60 border border-gray-200/80 p-3.5 pl-10 rounded-xl focus:outline-none focus:border-[#B38F4F] focus:bg-white text-gray-800 text-xs transition-colors shadow-inner"
                        placeholder="Mobile with Country Code"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 tracking-wider">
                      Subject of Inquiry *
                    </label>
                    <div className="relative">
                      <MessageSquare
                        className="absolute left-3.5 top-3.5 text-gray-300"
                        size={14}
                      />
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full bg-gray-50/60 border border-gray-200/80 p-3.5 pl-10 rounded-xl focus:outline-none focus:border-[#B38F4F] focus:bg-white text-gray-800 text-xs transition-colors shadow-inner"
                        placeholder="e.g. Custom Holiday Booking / Medical Query"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 tracking-wider">
                    Detailed Message Specifications *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-gray-50/60 border border-gray-200/80 p-4 rounded-xl focus:outline-none focus:border-[#B38F4F] focus:bg-white text-gray-800 text-xs transition-colors resize-none shadow-inner"
                    placeholder="Elaborate your requirement details here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0A192F] hover:bg-[#B38F4F] text-white font-bold uppercase tracking-widest py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 transform active:scale-[0.99] focus:outline-none"
                >
                  <Send size={14} className="transform rotate-45" /> Dispatch
                  Secure Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
