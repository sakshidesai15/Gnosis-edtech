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
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'franchise', label: 'Franchise' },
    { id: 'investors', label: 'Investors' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  // Determine if header should hover over dark (on Home Hero) or light (on internal pages)
  const isDarkHeroPage = currentPage === 'home' && !isScrolled;

  return (
    <header
      id="main-app-header"
      className={`sticky top-0 z-50 transition-all duration-300 w-full font-sans ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-md'
          : isDarkHeroPage
            ? 'bg-[#0A1128]/90 backdrop-blur-sm border-b border-white/5'
            : 'bg-white border-b border-slate-100'
      }`}
    >
      {/* Upper Advisory Strip */}
      <div 
        className={`text-[10.5px] font-mono tracking-wide py-2 px-4 sm:px-6 lg:px-8 border-b flex flex-wrap justify-between items-center gap-2 transition-colors duration-300 ${
          isDarkHeroPage 
            ? 'bg-[#060b1c] text-slate-400 border-b-white/5' 
            : 'bg-slate-50 text-slate-500 border-b-slate-150'
        }`}
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium">
            <Globe className={`w-3.5 h-3.5 ${isDarkHeroPage ? 'text-teal-400' : 'text-indigo-600'}`} />
            <span>HQ: Anantapur, Andhra Pradesh</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-500" />
            <span>Academic Support Line: +91 94915 99523</span>
          </span>
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <span className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] border transition-colors ${
            isDarkHeroPage 
              ? 'bg-[#0d1c3a] border-slate-800 text-teal-300' 
              : 'bg-indigo-50 border-indigo-100 text-indigo-700'
          }`}>
            <Activity className="w-3 h-3 text-emerald-500 animate-pulse" />
            IST: {currentTime}
          </span>
          <span className="hidden md:inline text-rose-500 text-[10px]">
            ● Academic Support Partner Live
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
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-505/25 transition-transform duration-300 group-hover:scale-105">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className={`block text-[15px] font-extrabold tracking-wider font-display leading-none transition-colors duration-300 ${isDarkHeroPage ? 'text-white' : 'text-slate-900'}`}>
                GNOSIS EDWORKS
              </span>
              <span className={`block text-[8px] font-mono tracking-widest font-bold uppercase mt-1 transition-colors duration-300 ${isDarkHeroPage ? 'text-teal-400' : 'text-indigo-600'}`}>
                Pvt. Ltd. • School Transformation Partner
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
                      ? isDarkHeroPage
                        ? 'bg-white/10 text-white shadow-sm font-extrabold'
                        : 'bg-indigo-50 text-indigo-700 shadow-xs'
                      : isDarkHeroPage
                        ? 'text-slate-300 hover:text-white hover:bg-white/5'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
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
              className={`p-2 rounded-full transition-all cursor-pointer ${
                isDarkHeroPage 
                  ? 'text-slate-400 hover:text-white hover:bg-white/5' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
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
              className="bg-[#6366f1] hover:bg-indigo-600 active:scale-95 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md shadow-indigo-500/10 cursor-pointer transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Get Free Briefing</span>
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
          className={`lg:hidden px-4 py-3 divide-y border-t transition-colors duration-300 ${
            isDarkHeroPage 
              ? 'bg-[#0A1128] border-slate-800 divide-slate-800 text-white' 
              : 'bg-white border-slate-100 divide-slate-100 text-slate-850'
          }`}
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
                      ? isDarkHeroPage
                        ? 'bg-white/10 text-white border-l-4 border-teal-405 border-teal-400'
                        : 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-500'
                      : isDarkHeroPage
                        ? 'text-slate-300 hover:bg-white/5'
                        : 'text-slate-600 hover:bg-slate-50'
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
              className="w-full bg-[#6366f1] text-white font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 px-4 shadow-md text-xs cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get B2B Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
