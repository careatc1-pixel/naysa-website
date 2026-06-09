'use client';
import React from 'react';
import { Palmtree, Plane, Hotel, Ship, Settings, PlusCircle, Compass, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';

const subNavItems = [
  { name: 'Holidays', icon: Palmtree, isActive: true, badge: null, link: '/domestic-tours' },
  { name: 'Flights', icon: Plane, isActive: false, badge: null, link: '#services' },
  { name: 'Hotels', icon: Hotel, isActive: false, badge: null, link: '#partners' },
  { name: 'Cruise', icon: Ship, isActive: false, badge: null, link: '#services' },
  { name: 'Customize', icon: Settings, isActive: false, badge: 'DIY', link: '#contact' },
  { name: 'Medical Tourism', icon: PlusCircle, isActive: false, badge: 'NEW', link: '/medical-tourism' },
  { name: 'Events', icon: Compass, isActive: false, badge: null, link: '#destinations' },
];

export default function SubNavbar() {
  return (
    <div className="w-full bg-white border-b border-gray-200 py-4 sticky top-24 z-40 shadow-sm overflow-x-auto scrollbar-none">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center w-full">
        
        {/* Symmetric Open Row Layout - All pills will have identical height and uniform padding */}
        <div className="flex items-center justify-center gap-3 w-full">
          {subNavItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link 
                key={idx} 
                href={item.link}
                className={`relative flex items-center justify-center gap-2 border px-5 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all duration-200 uppercase whitespace-nowrap h-10 w-auto ${
                  item.isActive 
                    ? 'border-red-500 text-red-500 bg-red-50/40 shadow-sm' 
                    : 'border-gray-200 text-gray-600 hover:border-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon size={14} className={item.isActive ? 'text-red-500' : 'text-gray-400'} />
                <span>{item.name}</span>
                
                {/* Micro Badges adjusted to not deform the pills */}
                {item.badge && (
                  <span className={`absolute -top-1.5 -right-1 text-[7px] font-black px-1.5 py-0.5 rounded text-white tracking-normal uppercase ${
                    item.badge === 'DIY' ? 'bg-red-600' : 'bg-[#B38F4F]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          {/* More Action Capsule matched perfectly to row dimensions */}
          <button className="flex items-center justify-center gap-1.5 border border-gray-200 text-gray-600 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase hover:border-gray-900 hover:bg-gray-50 h-10 w-auto whitespace-nowrap">
            <MoreHorizontal size={14} className="text-gray-400" />
            <span>More</span>
          </button>
        </div>

      </div>
    </div>
  );
}