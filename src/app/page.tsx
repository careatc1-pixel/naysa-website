'use client';
import React from 'react';
import SubNavbar from "./components/SubNavbar"; 
import Hero from "./components/Hero";       
import Services from "./components/Services"; 

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. SOTC Style Sub Navigation Strip */}
      <SubNavbar />
      
      {/* 2. Cinematic Background Slider */}
      <Hero />
      
      {/* 3. Core Information Console */}
      <Services />
    </main>
  );
}