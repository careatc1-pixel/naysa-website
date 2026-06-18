'use client';
import React from 'react';
import { Palmtree, Plane, Hotel, Ship, Settings, PlusCircle, Compass, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

const subNavItems = [
  { name: 'Corporate Events', icon: Compass, isActive: false, badge: null, link: '#destinations', isComingSoon: false },
  { name: 'Hotels', icon: Hotel, isActive: false, badge: null, link: '#partners', isComingSoon: false },
  { name: 'Medical Tourism', icon: PlusCircle, isActive: false, badge: 'NEW', link: '/medical-tourism', isComingSoon: false },
  { name: 'Holidays', icon: Palmtree, isActive: true, badge: null, link: '/domestic-tours', isComingSoon: false },
  { name: 'Flights', icon: Plane, isActive: false, badge: null, link: '#services', isComingSoon: true },
  { name: 'Customize', icon: Settings, isActive: false, badge: 'DIY', link: '#contact', isComingSoon: true },
  
  
];

export default function SubNavbar() {

  // Premium Gold & Navy Tone Toast Notification Function
  const showComingSoonAlert = (moduleName: string) => {
    toast.custom((t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-sm w-full bg-[#0A192F] border-2 border-[#B38F4F] shadow-2xl rounded-2xl pointer-events-auto flex p-4 font-serif`}>
        <div className="flex-1 flex items-center gap-3 text-left">
          <div className="w-8 h-8 rounded-full bg-[#B38F4F]/20 border border-[#B38F4F] flex items-center justify-center text-[#B38F4F] text-sm font-bold shrink-0 animate-bounce">
            ✨
          </div>
          <div>
            <p className="text-[10px] tracking-widest text-[#B38F4F] uppercase font-bold">
              {moduleName} Option
            </p>
            <p className="text-sm font-semibold text-white mt-0.5">
              New Experience Coming Soon!
            </p>
          </div>
        </div>
        <button 
          onClick={() => toast.dismiss(t.id)}
          className="ml-4 border-l border-white/10 pl-3 text-xs font-bold text-gray-400 hover:text-white focus:outline-none uppercase"
        >
          Close
        </button>
      </div>
    ), { duration: 3000 });
  };

  return (
    <div className="w-full bg-white border-b border-gray-200 py-4 sticky top-24 z-40 shadow-sm overflow-x-auto scrollbar-none">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center w-full">
        
        {/* Symmetric Open Row Layout - All pills will have identical height and uniform padding */}
        <div className="flex items-center justify-center gap-3 w-full">
          {subNavItems.map((item, idx) => {
            const Icon = item.icon;
            const buttonStyles = `relative flex items-center justify-center gap-2 border px-5 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all duration-200 uppercase whitespace-nowrap h-10 w-auto text-left focus:outline-none ${
              item.isActive 
                ? 'border-red-500 text-red-500 bg-red-50/40 shadow-sm' 
                : 'border-gray-200 text-gray-600 hover:border-gray-900 hover:bg-gray-50'
            }`;

            return (
              <React.Fragment key={idx}>
                {item.isComingSoon ? (
                  /* Coming Soon Modules render as Action Buttons to trigger Toast Alert */
                  <button
                    onClick={() => showComingSoonAlert(item.name)}
                    className={buttonStyles}
                  >
                    <Icon size={14} className={item.isActive ? 'text-red-500' : 'text-gray-400'} />
                    <span>{item.name}</span>
                    
                    {item.badge && (
                      <span className={`absolute -top-1.5 -right-1 text-[7px] font-black px-1.5 py-0.5 rounded text-white tracking-normal uppercase ${
                        item.badge === 'DIY' ? 'bg-red-600' : 'bg-[#B38F4F]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                ) : (
                  /* Active Live Routes render as normal functional Next Links */
                  <Link 
                    href={item.link}
                    className={buttonStyles}
                  >
                    <Icon size={14} className={item.isActive ? 'text-red-500' : 'text-gray-400'} />
                    <span>{item.name}</span>
                    
                    {item.badge && (
                      <span className={`absolute -top-1.5 -right-1 text-[7px] font-black px-1.5 py-0.5 rounded text-white tracking-normal uppercase ${
                        item.badge === 'DIY' ? 'bg-red-600' : 'bg-[#B38F4F]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}
              </React.Fragment>
            );
          })}

          {/* More Action Capsule matched perfectly to row dimensions */}
          <button 
            onClick={() => showComingSoonAlert('More Features')}
            className="flex items-center justify-center gap-1.5 border border-gray-200 text-gray-600 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase hover:border-gray-900 hover:bg-gray-50 h-10 w-auto whitespace-nowrap focus:outline-none"
          >
            <MoreHorizontal size={14} className="text-gray-400" />
            <span>More</span>
          </button>
        </div>

      </div>
    </div>
  );
}