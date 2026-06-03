/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { Menu, X, Landmark, Search, PhoneCall, HelpCircle, Activity, Globe } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  openSearchOverlay: () => void;
}

export default function Header({ currentPage, setCurrentPage, openSearchOverlay }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Track scroll position to adjust transparency and shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update IST real-time clock
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata',
      };
      const formatted = new Intl.DateTimeFormat('en-IN', options).format(new Date());
      setCurrentTime(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About / Promoter Desk' },
    { id: 'products', label: 'Education Ecosystem' },
    { id: 'investors', label: 'Investor Desk' },
    { id: 'services', label: 'Services / Solutions' },
    { id: 'contact', label: 'Contact' },
  ];

  // Determine if header should hover over dark or light - make it dark luxury in keeping with the gold & navy corporate theme
  const isDarkHeroPage = true;

  return (
    <header
      id="main-app-header"
      className={`sticky top-0 z-50 transition-all duration-300 w-full font-display ${
        isScrolled
          ? 'bg-[#0B1F3A]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-lg shadow-[#000]/30'
          : 'bg-[#0B1F3A] border-b border-white/5'
      }`}
    >
      {/* Upper Advisory Strip */}
      <div 
        className="text-[10.5px] font-mono tracking-wider py-2 px-4 sm:px-6 lg:px-8 border-b flex flex-wrap justify-between items-center gap-2 transition-colors duration-300 bg-[#071426] text-slate-300 border-b-white/5"
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium">
            <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>NATIONAL HO: Anantapur, Andhra Pradesh</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
            <span>Academic Support: +91 94915 99523</span>
          </span>
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] border bg-[#0d1c3a] border-slate-800 text-[#D4AF37]">
            <Activity className="w-3 h-3 text-[#D4AF37] animate-pulse" />
            IST: {currentTime}
          </span>
          <span className="hidden md:inline text-rose-400 text-[10px]">
            ● National Education Infrastructure Direct Network Active
          </span>
        </div>
      </div>

      {/* Main Core Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div
            id="brand-navigation-logo"
            onClick={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-[#D4AF37] to-[#f3e8ff] rounded-xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/20 transition-transform duration-300 group-hover:scale-105">
              <Landmark className="w-5 h-5 text-[#0B1F3A]" />
            </div>
            <div>
              <span className="block text-[15px] font-extrabold tracking-wider font-display leading-none text-white group-hover:text-[#D4AF37] transition-all">
                GNOSISEDWORKS
              </span>
              <span className="block text-[8px] font-mono tracking-widest font-bold uppercase mt-1 text-[#D4AF37]">
                PRIVATE LIMITED • ESTD INDIA
              </span>
            </div>
          </div>

          {/* Desktop Navigation Paths */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => {
                    setCurrentPage(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] shadow-sm font-extrabold'
                      : 'text-slate-200 hover:text-[#D4AF37] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Search Trigger and Consultation Portal Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="search-trigger-btn"
              onClick={openSearchOverlay}
              className="p-2 rounded-full transition-all cursor-pointer text-slate-300 hover:text-[#D4AF37] hover:bg-white/5"
              title="Search Corporate Index"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              id="quick-start-consult"
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-[#D4AF37] to-[#F5D061] hover:from-[#F5D061] hover:to-[#D4AF37] active:scale-95 text-[#0B1F3A] font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md shadow-[#D4AF37]/10 cursor-pointer transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Get Consultation</span>
            </button>
          </div>

          {/* Mobile Navigation controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-search-btn"
              onClick={openSearchOverlay}
              className={`p-2 rounded-full transition-all cursor-pointer ${
                isDarkHeroPage ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-full transition-all cursor-pointer ${
                isDarkHeroPage ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          id="mobile-navigation-drawer" 
          className="lg:hidden px-4 py-3 divide-y border-t bg-[#0B1F3A] border-[#D4AF37]/35 divide-slate-800 text-white"
        >
          <div className="py-2 space-y-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#D4AF37]/15 text-[#D4AF37] border-l-4 border-[#D4AF37]'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="py-4">
            <button
              id="mobile-consultation-cta"
              onClick={() => {
                setCurrentPage('contact');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full bg-gradient-to-r from-[#D4AF37] to-[#F5D061] text-[#0B1F3A] font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 px-4 shadow-md text-xs cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
