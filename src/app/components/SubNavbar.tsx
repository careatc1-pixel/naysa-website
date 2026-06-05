'use client';
import React from 'react';
import { Palmtree, Plane, Hotel, Ship, Settings, Compass, PlusCircle, MoreHorizontal, Send } from 'lucide-react';
import Link from 'next/link';

const subNavItems = [
  { name: 'Holidays', icon: Palmtree, isActive: true, badge: null, link: '#destinations' },
  { name: 'Flights', icon: Plane, isActive: false, badge: null, link: '#services' },
  { name: 'Hotels', icon: Hotel, isActive: false, badge: null, link: '#partners' },
  { name: 'Cruise', icon: Ship, isActive: false, badge: null, link: '#services' },
  { name: 'Customize', icon: Settings, isActive: false, badge: 'DIY', link: '#contact' },
  { name: 'Medical Tourism', icon: PlusCircle, isActive: false, badge: 'NEW', link: '#medical-tourism' },
  { name: 'Darshans', icon: Compass, isActive: false, badge: null, link: '#destinations' },
];

export default function SubNavbar() {
  return (
    <div className="w-full bg-white border-b border-gray-200 py-3 sticky top-24 z-40 shadow-sm overflow-x-auto scrollbar-none">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 min-w-[1000px]">
        
        {/* Left Side: Capsule Pills Section */}
        <div className="flex items-center gap-3">
          {subNavItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link 
                key={idx} 
                href={item.link}
                className={`relative flex items-center gap-2 border px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 uppercase ${
                  item.isActive 
                    ? 'border-red-500 text-red-500 bg-red-50/40' 
                    : 'border-gray-300 text-gray-700 hover:border-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon size={14} className={item.isActive ? 'text-red-500' : 'text-gray-500'} />
                <span>{item.name}</span>
                
                {/* Micro Alert Badges like 'DIY' or 'NEW' */}
                {item.badge && (
                  <span className={`absolute -top-2 -right-2 text-[8px] font-black px-1.5 py-0.5 rounded text-white tracking-normal uppercase ${
                    item.badge === 'DIY' ? 'bg-red-600' : 'bg-[#B38F4F]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          {/* More Dropdown Trigger */}
          <button className="flex items-center gap-1.5 border border-gray-300 text-gray-700 px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase hover:border-gray-900 hover:bg-gray-50">
            <MoreHorizontal size={14} className="text-gray-500" />
            <span>More</span>
          </button>
        </div>

        {/* Right Side: Standalone Plan Button */}
        <div className="flex items-center">
          <Link 
            href="#contact" 
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-bold text-sm tracking-wider uppercase group transition-all"
          >
            <div className="bg-red-600 text-white p-2 rounded-lg group-hover:bg-red-700 shadow-sm transition-colors">
              <Send size={14} className="transform rotate-45" />
            </div>
            <span>Plan My Tour</span>
          </Link>
        </div>

      </div>
    </div>
  );
}