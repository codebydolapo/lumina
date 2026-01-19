"use client";
import React, { useState, useEffect } from 'react';
import { Sun, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 border-b",
      isScrolled ? "bg-solar-blue/80 backdrop-blur-md border-white/10 py-4" : "bg-transparent border-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-solar-yellow p-1.5 rounded-lg">
            <Sun className="text-solar-blue" size={24} fill="currentColor" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">LUMINA</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-slate-300 font-medium">
          <a href="#" className="hover:text-solar-yellow transition-colors">Residential</a>
          <a href="#" className="hover:text-solar-yellow transition-colors">Commercial</a>
          <a href="#" className="hover:text-solar-yellow transition-colors">Process</a>
        </div>

        <button className="hidden md:block px-5 py-2.5 bg-solar-yellow text-solar-blue font-bold rounded-lg hover:shadow-[0_0_20px_rgba(253,184,19,0.4)] transition-all">
          Free Consultation
        </button>

        <Menu className="md:hidden text-white" />
      </div>
    </nav>
  );
}