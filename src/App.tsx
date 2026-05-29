/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId, ServiceDetail } from './types';
import { SERVICES_DATA, LEADERSHIP_DATA, BLOG_POSTS, INVESTOR_FAQS, IMPACT_COUNTERS, SCHOOL_TESTIMONIALS } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import ERPSimulator from './components/ERPSimulator';
import STEMSandbox from './components/STEMSandbox';
import ROICalculator from './components/ROICalculator';
import ContactPortal from './components/ContactPortal';
import { motion, AnimatePresence } from 'motion/react';

import {
  ArrowRight, CheckSquare, Search, Award, Users, Cpu,
  Laptop, Orbit, BookOpen, Clock, Building2, Megaphone,
  CheckCircle2, HelpCircle, Star, Phone, School, Eye, X, Compass, Globe,
  ArrowUpRight, ShieldCheck, Database, Layers, Sparkles, Activity, FileSpreadsheet, Quote
} from 'lucide-react';

const TRUSTED_SCHOOLS = [
  { name: 'Vikas High School', location: 'Anantapur', crest: 'VHS' },
  { name: 'Century Global Academy', location: 'Bengaluru', crest: 'CGA' },
  { name: 'Ashok Memorial Convent', location: 'Kadapa', crest: 'AMC' },
  { name: 'Emerald Heights Academics', location: 'Chittoor', crest: 'EHA' },
  { name: 'Sacred Heart Model School', location: 'Kurnool', crest: 'SHS' },
  { name: 'Gnosis Smart Academy', location: 'Anantapur', crest: 'GSA' },
  { name: 'Saraswathi Vidya Mandir', location: 'Bellary', crest: 'SVM' },
  { name: 'Sri Krishna Integrated College', location: 'Hindupur', crest: 'SKC' }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceTab, setSelectedServiceTab] = useState('erp');
  const [activeBlogId, setActiveBlogId] = useState<string | null>(null);

  // Home ecosystem interaction state
  const [activeEcosystemNode, setActiveEcosystemNode] = useState<'erp' | 'lms' | 'robotics' | 'space' | 'curriculum'>('erp');
  
  // Accordion faq states
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  // Home Page ROI Calculator sliders
  const [roiStudentCount, setRoiStudentCount] = useState(500);
  const [roiMonthlyFee, setRoiMonthlyFee] = useState(1500);

  // Simple search indexes cross-referencing pages
  const handleSearchOnSite = () => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const results: { title: string; page: PageId; snippet: string; type: string }[] = [];

    SERVICES_DATA.forEach(s => {
      if (s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)) {
        results.push({
          title: s.title,
          page: 'services',
          snippet: s.description,
          type: 'Service Upgrade'
        });
      }
    });

    LEADERSHIP_DATA.forEach(l => {
      if (l.name.toLowerCase().includes(query) || l.bio.toLowerCase().includes(query)) {
        results.push({
          title: `Dr/Mrs - ${l.name}`,
          page: 'about',
          snippet: l.bio,
          type: 'Leadership Member'
        });
      }
    });

    BLOG_POSTS.forEach(b => {
      if (b.title.toLowerCase().includes(query) || b.snippet.toLowerCase().includes(query)) {
        results.push({
          title: b.title,
          page: 'blog',
          snippet: b.snippet,
          type: 'Scientific Insight Blog'
        });
      }
    });

    return results;
  };

  const searchResults = handleSearchOnSite();

  const renderServiceIcon = (name: string, className = "w-6 h-6") => {
    switch (name) {
      case 'Building2': return <Building2 className={className} />;
      case 'Laptop': return <Laptop className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Orbit': return <Orbit className={className} />;
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Users': return <Users className={className} />;
      case 'Megaphone': return <Megaphone className={className} />;
      case 'Award': return <Award className={className} />;
      default: return <Award className={className} />;
    }
  };

  return (
    <div className="bg-[#fafbfc] text-slate-800 min-h-screen flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      
      {/* Upper Header Struct */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        openSearchOverlay={() => setSearchOpen(true)}
      />

      {/* Global Search Overlay Modal */}
      {searchOpen && (
        <div id="global-search-overlay-modal" className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex justify-center pt-24 px-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl max-h-[70vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
              <Search className="w-5 h-5 text-indigo-500" />
              <input
                type="text"
                placeholder="Search services, products, leadership, papers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-slate-800 outline-none text-base font-medium placeholder-slate-400"
                autoFocus
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto divide-y divide-slate-100">
              {searchResults.length > 0 ? (
                searchResults.map((result, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setCurrentPage(result.page);
                      if (result.page === 'services') {
                        const matchedTab = SERVICES_DATA.find(s => s.title === result.title);
                        if (matchedTab) setSelectedServiceTab(matchedTab.id);
                      }
                      setSearchOpen(false);
                      setSearchQuery('');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="py-3.5 hover:bg-slate-50 px-2 rounded-lg cursor-pointer transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-slate-900 font-bold text-sm font-display">{result.title}</span>
                      <span className="text-[9.5px] uppercase font-mono font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                        {result.type}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">{result.snippet}</p>
                  </div>
                ))
              ) : searchQuery ? (
                <p className="text-slate-500 text-xs text-center py-10 font-mono">
                  No matches found for "{searchQuery}". Try 'ERP', 'Space', 'Robotics' or 'Franchise'.
                </p>
              ) : (
                <div className="text-slate-500 text-xs py-8 text-center space-y-3">
                  <p className="font-semibold text-slate-400 uppercase tracking-widest text-[10px]">Recommended Hotwords</p>
                  <div className="flex justify-center gap-2 mt-2 flex-wrap">
                    {['ERP', 'LMS', 'Robotics', 'Space Science', 'Consulting', 'Franchise'].map(w => (
                      <button
                        key={w}
                        onClick={() => setSearchQuery(w)}
                        className="bg-slate-50 hover:bg-indigo-50 border border-slate-200/60 text-slate-600 hover:text-indigo-600 px-3 py-1.5 text-xs font-medium rounded-full transition-all"
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Main Page Content */}
      <main className="flex-grow">
        
        {/* ================= PAGE: HOME ================= */}
        {currentPage === 'home' && (
          <div id="page-home" className="animate-fade-in">
            
            {/* SaaS HERO SECTION - Deep Blue Gradient with Light Highlights */}
            <section className="relative bg-gradient-to-b from-[#0d1530] via-[#050B20] to-[#010515] text-white pt-20 pb-32 overflow-hidden border-b border-slate-900">
              
              {/* Starry matrix backdrop effect */}
              <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,rgba(99,102,241,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.08)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
              
              {/* Blur glows */}
              <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/20 rounded-full filter blur-[100px] pointer-events-none"></div>
              <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-teal-500/10 rounded-full filter blur-[80px] pointer-events-none"></div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Column Text & CTAs */}
                  <div className="lg:col-span-6 space-y-8 text-left">
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded-full px-4 py-1.5 text-xs font-mono font-bold tracking-wider uppercase"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
                      🎓 India's Premier School Transformation Partner
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="space-y-4"
                    >
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display leading-[1.12]">
                        The Unified <br />
                        <span className="bg-gradient-to-r from-teal-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                          School Transformation Suite
                        </span>
                      </h1>
                      <p className="text-slate-300 font-sans text-base sm:text-lg leading-relaxed max-w-xl">
                        Gnosis Edworks Pvt. Ltd. equips regional private schools with unified, institutional-grade academic management ERPs, interactive LMS boards, smart Robotics & Space Science labs, and expert textbook curriculum under a single contract.
                      </p>
                    </motion.div>

                    {/* Stats metrics snippet inline */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="grid grid-cols-3 gap-6 py-4 border-y border-slate-800/60 max-w-lg"
                    >
                      <div>
                        <span className="block text-2xl sm:text-3xl font-bold text-white font-display">45+</span>
                        <span className="block text-[10px] text-slate-400 font-mono tracking-wider uppercase mt-1">Transformed Schools</span>
                      </div>
                      <div>
                        <span className="block text-2xl sm:text-3xl font-bold text-teal-400 font-display">12,000+</span>
                        <span className="block text-[10px] text-slate-400 font-mono tracking-wider uppercase mt-1">Active Learners</span>
                      </div>
                      <div>
                        <span className="block text-2xl sm:text-3xl font-bold text-indigo-400 font-display">98%</span>
                        <span className="block text-[10px] text-slate-400 font-mono tracking-wider uppercase mt-1">Parent Trust Rate</span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="flex flex-col sm:flex-row items-center gap-4 pt-2"
                    >
                      <button
                        onClick={() => {
                          setCurrentPage('services');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold px-8 py-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all tracking-wide"
                      >
                        Explore School Solutions
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setCurrentPage('products');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white font-bold px-8 py-4 rounded-xl text-sm hover:bg-slate-800/80 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Try the STEM Sandbox
                      </button>
                    </motion.div>
                  </div>

                  {/* Right Column Interactive School Ecosystem Graphic */}
                  <div className="lg:col-span-6 relative">
                    <div className="relative w-full aspect-square max-w-[500px] mx-auto bg-slate-900/40 p-8 rounded-3xl border border-slate-800/60 backdrop-blur-lg">
                      <div className="absolute top-4 right-4 bg-slate-950/80 px-2.5 py-1 text-[10px] font-mono border border-slate-800 rounded text-teal-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
                        LIVE NETWORK ENGAGED
                      </div>

                      {/* Ecosystem Central Core */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center z-10">
                          <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-teal-500 rounded-full flex items-center justify-center shadow-2xl shadow-indigo-500/50 relative border-4 border-slate-950">
                            <Compass className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '15s' }} />
                          </div>
                          <span className="block text-xs font-mono tracking-wider font-bold text-white mt-3 uppercase">GNOSIS HUB</span>
                          <span className="block text-[8px] font-mono text-cyan-400 uppercase">Core OS v4.2</span>
                        </div>
                      </div>

                      {/* SVG Orbital Lines */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="3 3" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(20,184,166,0.1)" strokeWidth="0.5" />
                        
                        {/* Interactive dynamic line based on selection */}
                        {activeEcosystemNode === 'erp' && <line x1="50" y1="50" x2="50" y2="20" stroke="rgba(20,184,166,0.3)" strokeWidth="0.8" className="animate-pulse" />}
                        {activeEcosystemNode === 'lms' && <line x1="50" y1="50" x2="80" y2="35" stroke="rgba(99,102,241,0.3)" strokeWidth="0.8" className="animate-pulse" />}
                        {activeEcosystemNode === 'robotics' && <line x1="50" y1="50" x2="70" y2="75" stroke="rgba(139,92,246,0.3)" strokeWidth="0.8" className="animate-pulse" />}
                        {activeEcosystemNode === 'space' && <line x1="50" y1="50" x2="30" y2="75" stroke="rgba(244,63,94,0.3)" strokeWidth="0.8" className="animate-pulse" />}
                        {activeEcosystemNode === 'curriculum' && <line x1="50" y1="50" x2="20" y2="35" stroke="rgba(234,179,8,0.3)" strokeWidth="0.8" className="animate-pulse" />}
                      </svg>

                      {/* Orbit Nodes */}
                      {[
                        { id: 'erp', label: 'CRM ERP', icon: <Building2 className="w-4 h-4" />, pos: 'top-10 left-1/2 -translate-x-1/2', color: 'border-teal-500 text-teal-400 bg-teal-500/10' },
                        { id: 'lms', label: 'Smart LMS', icon: <Laptop className="w-4 h-4" />, pos: 'top-1/3 right-4', color: 'border-indigo-500 text-indigo-400 bg-indigo-500/10' },
                        { id: 'robotics', label: 'Robotics', icon: <Cpu className="w-4 h-4" />, pos: 'bottom-16 right-12', color: 'border-purple-500 text-purple-400 bg-purple-500/10' },
                        { id: 'space', label: 'Space Lab', icon: <Orbit className="w-4 h-4" />, pos: 'bottom-16 left-12', color: 'border-rose-500 text-rose-400 bg-rose-500/10' },
                        { id: 'curriculum', label: 'K-10 Books', icon: <BookOpen className="w-4 h-4" />, pos: 'top-1/3 left-4', color: 'border-yellow-500 text-yellow-400 bg-yellow-500/10' }
                      ].map(node => (
                        <button
                          key={node.id}
                          onClick={() => setActiveEcosystemNode(node.id as any)}
                          className={`absolute ${node.pos} z-20 flex flex-col items-center gap-1 group cursor-pointer`}
                        >
                          <div className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-300 ${node.color} ${activeEcosystemNode === node.id ? 'scale-115 ring-4 ring-indigo-500/25 shadow-lg' : 'hover:scale-105 filter brightness-75 hover:brightness-100'}`}>
                            {node.icon}
                          </div>
                          <span className={`text-[9px] font-mono font-bold tracking-wider uppercase transition-colors ${activeEcosystemNode === node.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>{node.label}</span>
                        </button>
                      ))}

                      {/* Selected Node Real-time Display Console */}
                      <div className="absolute bottom-4 left-4 right-4 bg-slate-950/70 py-3 px-4 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                        <div>
                          <span className="block text-slate-500 text-[8px] uppercase tracking-wider">Operational Node View:</span>
                          <span className="text-white font-bold uppercase tracking-wider flex items-center gap-1.5 mt-0.5">
                            {activeEcosystemNode === 'erp' && <><Building2 className="w-3.5 h-3.5 text-teal-400" /> Administrative ERP</>}
                            {activeEcosystemNode === 'lms' && <><Laptop className="w-3.5 h-3.5 text-indigo-400" /> Digital LMS Portal</>}
                            {activeEcosystemNode === 'robotics' && <><Cpu className="w-3.5 h-3.5 text-purple-400" /> AI Robotics Laboratory</>}
                            {activeEcosystemNode === 'space' && <><Orbit className="w-3.5 h-3.5 text-rose-400" /> Astro Space Telescope</>}
                            {activeEcosystemNode === 'curriculum' && <><BookOpen className="w-3.5 h-3.5 text-yellow-500" /> National Content Syllabus</>}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-slate-500 text-[8px] uppercase tracking-wider">Metrics Status:</span>
                          <span className="text-teal-400 font-bold block mt-0.5">
                            {activeEcosystemNode === 'erp' && 'Reconciliation Active (99.8%)'}
                            {activeEcosystemNode === 'lms' && '342 online sessions active'}
                            {activeEcosystemNode === 'robotics' && 'Micro Controller 16Mhz'}
                            {activeEcosystemNode === 'space' && 'smart tracking locked (42°)'}
                            {activeEcosystemNode === 'curriculum' && 'ICSE/CBSE Compliant'}
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SECTIONS: TRUSTED BY SCHOOLS (SaaS Client logo ticker) */}
            <section className="bg-white py-12 border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-xs font-mono uppercase tracking-widest text-slate-400 font-bold mb-6">
                  Empowering Regional Private Institutions Across South India
                </p>
                <div className="relative overflow-hidden w-full h-12 flex items-center">
                  {/* Left/Right masks for smooth fade */}
                  <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>
                  
                  <div className="animate-marquee whitespace-nowrap flex items-center gap-12 font-display text-slate-400 font-bold tracking-wider text-sm sm:text-base">
                    {TRUSTED_SCHOOLS.concat(TRUSTED_SCHOOLS).map((sch, i) => (
                      <span key={i} className="flex items-center gap-2 hover:text-slate-600 transition-colors">
                        <span className="w-7 h-7 bg-slate-100 border border-slate-200/60 text-indigo-600 flex items-center justify-center rounded-md text-[10px] font-extrabold">{sch.crest}</span>
                        <span>{sch.name}</span>
                        <span className="text-[10px] text-slate-350 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded uppercase font-mono">{sch.location}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SECTIONS: IMPACT METRICS SECTION */}
            <section className="py-24 bg-slate-50/50 border-b border-slate-100 relative">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-4 mb-16">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold bg-[#6366f1]/8 px-3.5 py-1.5 rounded-full">Proven Educational Outcomes</span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">Gnosis School Scale & Educational Impact</h2>
                  <p className="text-slate-500 max-w-2xl mx-auto text-sm leading-relaxed">
                    By introducing hands-on science labs and simplified administration pipelines, our partner schools achieve higher enrollment, smoother operations, and stellar board results.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {[
                    { val: '45+', label: 'Elite School Affiliations', desc: 'Active partner campuses modernized with Gnosis school kits and templates.', color: 'from-blue-500 to-indigo-500', percent: '95%' },
                    { val: '12,000+', label: 'Enrolled Academic Scholars', desc: 'Active scholars engaging daily with robotics labs, LMS, and space kits.', color: 'from-teal-400 to-emerald-500', percent: '100%' },
                    { val: '650+', label: 'Certified Educators Trained', desc: 'Teachers empowered through our custom academic pedagogy seminars and lab camps.', color: 'from-purple-500 to-indigo-600', percent: '88%' },
                    { val: '₹4.2L', label: 'Average Capital Protected', desc: 'Annual school fees safely recovered with automatic payment tracking and ledger help.', color: 'from-rose-500 to-pink-500', percent: '92%' }
                  ].map((metric, i) => (
                    <div key={i} className="bg-white border border-slate-150 p-8 rounded-2xl premium-card-shadow relative overflow-hidden flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className={`w-12 h-1.5 bg-gradient-to-r ${metric.color} rounded-full`}></div>
                        <div>
                          <span className="block text-4xl font-extrabold text-slate-900 font-display tracking-tight">{metric.val}</span>
                          <span className="block text-sm font-semibold text-slate-900 mt-1 font-display">{metric.label}</span>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed">{metric.desc}</p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono font-bold text-slate-400">
                        <span>ESTABLISHED RATE:</span>
                        <span className="text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> {metric.percent}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTIONS: INTERACTIVE SERVICES GRID (The 8 Columns Upgrade) */}
            <section className="py-24 bg-white border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-16">
                  <div className="space-y-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 font-bold bg-indigo-50 px-3.5 py-1.5 rounded-full block w-max">School Catalog</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">Deep Integration. Complete Academic Excellence.</h2>
                  </div>
                  <button
                    onClick={() => {
                      setCurrentPage('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold flex items-center gap-1.5 group cursor-pointer"
                  >
                    View detailed service specs 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {SERVICES_DATA.map((srv, idx) => (
                    <div 
                      key={srv.id} 
                      onClick={() => {
                        setSelectedServiceTab(srv.id);
                        setCurrentPage('services');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-slate-50/50 hover:bg-white border border-slate-200/60 p-6 rounded-2xl premium-card-shadow transition-all duration-300 flex flex-col justify-between cursor-pointer group hover:border-indigo-400"
                    >
                      <div className="space-y-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-250/60 shadow-sm text-[#6366f1] group-hover:bg-[#6366f1] group-hover:text-white transition-all duration-300">
                          {renderServiceIcon(srv.iconName, "w-5 h-5")}
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-extrabold text-[#0f172a] text-base font-display">{srv.title}</h3>
                          <div className="flex gap-1.5 flex-wrap">
                            <span className="text-[8px] tracking-wide uppercase font-mono bg-white border border-slate-100 rounded px-1.5 text-indigo-500 font-bold">NEP 2020 Compliant</span>
                          </div>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">{srv.description}</p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100/60 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-[#6366f1] transition-colors">
                        <span>Inspect Specs</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTIONS: PARTNER LOGOS & SIMULATOR PREVIEW */}
            <section className="py-24 bg-slate-950 text-white overflow-hidden relative border-y border-slate-900">
              <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-indigo-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-4 space-y-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold bg-teal-500/10 px-3 py-1 rounded-md">Live Platform Embed</span>
                    <h2 className="text-3xl font-extrabold font-display leading-tight">Test the Gnosis Interactive Suite</h2>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      Interact with our active live ERP simulator relative to student registers and STEM sandbox widgets below. Experience simple, intuitive tools designed to reduce heavy teacher workloads.
                    </p>
                    <div className="space-y-3.5 text-xs text-slate-300">
                      <div className="flex gap-2 items-start">
                        <CheckSquare className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span>Reconcile daily fee allocations dynamically</span>
                      </div>
                      <div className="flex gap-2 items-start">
                        <CheckSquare className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span>Assemble standard STEM microcode logic</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setCurrentPage('products');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      Explore Products Console <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="bg-slate-900/60 p-4 sm:p-6 rounded-3xl border border-slate-800 backdrop-blur-md">
                      <ERPSimulator />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTIONS: SUCCESS STORIES / TESTIMONIALS */}
            <section className="py-24 bg-white border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-4 mb-20">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold bg-[#6366f1]/8 px-3.5 py-1.5 rounded-full">Trust Validation</span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">Success Stories from Core Board Trustees</h2>
                  <p className="text-slate-500 max-w-2xl mx-auto text-sm leading-relaxed">
                    Read strategic institutional feedbacks detailing administrative optimization milestones and local market enrollment growths.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                  {SCHOOL_TESTIMONIALS.map((tstm, i) => (
                    <div key={i} className="bg-slate-50/50 border border-slate-200/60 p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between premium-card-shadow">
                      <div className="absolute top-6 right-6 text-indigo-500/10 pointer-events-none">
                        <Quote className="w-16 h-16 transform rotate-180" />
                      </div>
                      
                      <div className="space-y-6">
                        <div className="flex gap-1 text-amber-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="w-4 h-4 fill-amber-400" />
                          ))}
                        </div>
                        <p className="text-slate-600 italic text-sm leading-relaxed z-10 relative">
                          "{tstm.quote}"
                        </p>
                      </div>

                      <div className="mt-8 pt-6 border-t border-slate-100/85 flex items-center gap-4">
                        <div className="w-11 h-11 bg-indigo-50 border border-indigo-150 text-indigo-600 rounded-full flex items-center justify-center font-bold text-sm">
                          {tstm.author.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <strong className="text-[#0f172a] text-sm block font-bold font-display">{tstm.author}</strong>
                          <span className="text-slate-500 text-[10px] uppercase font-mono tracking-wider">{tstm.school}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTIONS: FOUNDER SPOTLIGHT SECTION (High End Bento Card) */}
            <section className="py-24 bg-slate-50/50 border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-4 mb-16">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold bg-[#6366f1]/8 px-3.5 py-1.5 rounded-full">Corporate Leadership</span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">Message From Our Governing Board</h2>
                  <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
                    Decades of regional school administration experience driving corporate educational integrity.
                  </p>
                </div>

                <div className="bg-[#0A1128] rounded-3xl border border-slate-800 text-white p-8 md:p-14 relative overflow-hidden max-w-5xl mx-auto shadow-2xl">
                  {/* Glowing core behind image */}
                  <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/10 rounded-full filter blur-[80px] pointer-events-none"></div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-8 space-y-6">
                      <span className="text-[10px] text-teal-400 font-mono font-bold tracking-widest uppercase block bg-teal-500/10 border border-teal-500/20 w-max px-2.5 py-0.5 rounded">DIRECTOR SPOKESPERSON</span>
                      <blockquote className="text-white text-lg sm:text-xl font-serif italic leading-relaxed text-slate-200">
                        "Regional middle-income families actively seek advanced tech tools; managing separate licenses limits school capacities. Gnosis delivers a cohesive core pipeline to secure long-term institutional scalability."
                      </blockquote>
                      <div className="space-y-1">
                        <strong className="text-white text-base block font-bold font-display">Dr. Y. Madhusudhana Reddy</strong>
                        <span className="text-slate-400 text-xs font-mono block">Founder & Managing Director • Gnosis Edworks Pvt. Ltd.</span>
                      </div>
                      <div className="flex gap-4">
                        <button
                          onClick={() => {
                            setCurrentPage('about');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-100 hover:text-white px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                        >
                          Read Bio & Board Governance <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="lg:col-span-4 flex justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#6366f1]/15 to-transparent rounded-2xl filter blur-sm"></div>
                      <img
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=325&h=325"
                        alt="Dr. Y. Madhusudhana Reddy photo"
                        className="w-56 h-56 rounded-2xl border border-slate-850 object-cover shadow-2xl relative z-10 filter brightness-95"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTIONS:FAQ SECTION */}
            <section className="py-24 bg-white border-b border-slate-100">
              <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <div className="text-center space-y-4 mb-16">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold bg-[#6366f1]/8 px-3.5 py-1.5 rounded-full">Clear Disclosures</span>
                  <h2 className="text-3xl font-extrabold text-slate-900 font-display">Frequently Briefed Inquiries</h2>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xl mx-auto">
                    Understand school licensing metrics, CBSE/ICSE board compliance updates, pedagogy timelines, and contract security details.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    { q: 'How does the hardware maintenance contract work for Space Labs and Robotics?', a: 'Gnosis Edworks provides a comprehensive 12-month initial technical coverage warranty on all microcontrollers, electronic circuit kits, and smart telescope optics. Afterwards, our clients can leverage low-cost annual maintenance contracts (AMCs) which include quarterly physical diagnostic visits, hardware part replacements, and firmware/software updates.' },
                    { q: 'Are your curriculum books and LMS structures compliant with new NEP school board directives?', a: 'Yes, absolutely. Our custom K-10 curriculum catalogs, worksheets, and active school LMS modules comply with state boards and the latest NEP 2020 frameworks. This includes early childhood developmental guidelines (ECE), vocational exposure courses, and grade-wise AI block coding templates.' },
                    { q: 'Does Gnosis assist in teacher recruitment and initial onboarding?', a: 'Yes. For partner schools (especially those under our Franchise framework), Gnosis conducts intensive recruitment screening assessments to hire administrative staff and core teachers in mathematics, digital sciences, and physics. We then organize mandatory pedagogical training bootcamps to ensure absolute mastery of our interactive platforms.' },
                    { q: 'Can our school migrate standard offline student rosters into the Gnosis ERP system easily?', a: 'Our expert database team handles the complete initial migration cycle for your school rosters. By converting offline files (Excel sheets, ledgers, admissions logs) structures, we secure and populate your custom cloud database within 72 business hours with zero loss of records.' }
                  ].map((faq, i) => (
                    <div key={i} className="border border-slate-200/80 rounded-2xl overflow-hidden transition-all duration-300">
                      <button
                        onClick={() => setExpandedFaqIndex(expandedFaqIndex === i ? null : i)}
                        className="w-full text-left py-5 px-6 font-semibold text-slate-900 hover:bg-slate-50 flex items-center justify-between gap-4 font-display text-sm sm:text-base cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0" />
                          <span>{faq.q}</span>
                        </span>
                        <motion.span 
                          animate={{ rotate: expandedFaqIndex === i ? 180 : 0 }}
                          className="text-slate-400"
                        >
                          <ChevronIcon />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {expandedFaqIndex === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="bg-slate-50/50"
                          >
                            <p className="py-5 px-8 text-xs sm:text-sm text-slate-500 leading-relaxed border-t border-slate-100">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTIONS: CTA BANNER BEFORE FOOTER with interactive slider estimator */}
            <section className="py-24 bg-gradient-to-b from-[#0A1128] to-[#04081c] text-white relative overflow-hidden border-t border-slate-950">
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,rgba(99,102,241,0.06)_100%)]"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                  <span className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-full px-4 py-1.5 text-xs font-mono font-bold tracking-wider uppercase">
                    Partner With Us Today
                  </span>
                  
                  <h2 className="text-3xl sm:text-5xl font-extrabold font-display leading-[1.12]">
                    Ready to Transform <br /> Your Educational Campus?
                  </h2>
                  <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                    Schedule a private technology briefing on campus or request a custom quotation mapping Gnosis ERP software, textbooks licensing, and advanced hardware laboratories.
                  </p>

                  {/* Interactive Fee Revenue / Time Recovery Estimator Widget inside CTA */}
                  <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 text-left space-y-6 max-w-xl mx-auto my-10">
                    <div className="text-center pb-2 border-b border-slate-800">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 font-bold block">GNOSIS ERP ESTIMATED VALUE MATRIX</span>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>CAMPUS ENROLLMENT INDEX</span>
                          <span className="text-white font-bold">{roiStudentCount} Students</span>
                        </div>
                        <input 
                          type="range" 
                          min="100" 
                          max="2000" 
                          step="50"
                          value={roiStudentCount}
                          onChange={(e) => setRoiStudentCount(Number(e.target.value))}
                          className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>MEAN MONTHLY TUITION FEE</span>
                          <span className="text-white font-bold">₹{roiMonthlyFee} / Month</span>
                        </div>
                        <input 
                          type="range" 
                          min="500" 
                          max="8000" 
                          step="100"
                          value={roiMonthlyFee}
                          onChange={(e) => setRoiMonthlyFee(Number(e.target.value))}
                          className="w-full accent-teal-400 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="bg-slate-950/80 p-4 rounded-xl border border-indigo-500/10 flex items-center justify-between gap-4 font-mono">
                      <div>
                        <span className="block text-[8px] text-slate-400 uppercase tracking-widest leading-none">Recoverable Fee Leakages:</span>
                        <span className="text-teal-400 font-extrabold text-lg sm:text-xl block mt-1">₹{Math.floor(roiStudentCount * roiMonthlyFee * 12 * 0.035).toLocaleString('en-IN')}<span className="text-xs font-medium text-slate-400">/Yr</span></span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[8px] text-slate-300 uppercase tracking-widest leading-none">Admin Time Preserved:</span>
                        <span className="text-indigo-400 font-extrabold text-lg sm:text-xl block mt-1">~{Math.floor(roiStudentCount * 0.8)} <span className="text-xs font-medium text-slate-400">Hrs/Yr</span></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <button
                      onClick={() => {
                        setCurrentPage('contact');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full sm:w-auto bg-[#6366f1] hover:bg-indigo-600 text-white font-extrabold px-8 py-4 rounded-xl text-xs sm:text-sm shadow-xl shadow-[#6366f1]/20 cursor-pointer active:scale-95 transition-all text-center tracking-wider uppercase font-display block"
                    >
                      Request Institutional Proposal Now
                    </button>
                    <button
                      onClick={() => {
                        setCurrentPage('products');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full sm:w-auto bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-xl text-xs sm:text-sm transition-colors text-center cursor-pointer block"
                    >
                      Simulate ROI Diagnostics
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= PAGE: ABOUT US ================= */}
        {currentPage === 'about' && (
          <div id="page-about" className="py-16 px-4 max-w-7xl mx-auto space-y-16 animate-fade-in bg-white border border-slate-200/40 rounded-3xl mt-6">
            <div className="space-y-4 mr-auto max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 font-bold bg-indigo-50 px-3 py-1 rounded w-max block">Learn About Gnosis</span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] font-display">Governance & Academic Corporate Trust</h1>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mt-2">
                Gnosis Edworks Pvt. Ltd. is committed to helping schools embrace the future of education through technology-driven and student-centered solutions. Our integrated ecosystem enables schools to access modern learning tools, academic resources, digital platforms, STEM programs, teacher training, and institutional development services from a single trusted partner.
              </p>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                We primarily focus on supporting schools in Tier-2, Tier-3, and emerging educational markets by making quality education technology accessible, affordable, and effective.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50/50 border border-slate-200/50 p-8 rounded-2xl space-y-4">
                <span className="text-[10px] font-mono text-indigo-600 font-bold uppercase tracking-widest block">OUR VISION</span>
                <p className="text-slate-600 text-sm leading-relaxed font-semibold">
                  To become India's most trusted partner for school transformation by delivering innovative educational solutions, advanced technology platforms, and future-ready learning ecosystems.
                </p>
              </div>

              <div className="bg-slate-50/50 border border-slate-200/50 p-8 rounded-2xl space-y-4">
                <span className="text-[10px] font-mono text-teal-600 font-bold uppercase tracking-widest block">OUR MISSION</span>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To empower schools with integrated academic, technology, and infrastructure solutions that improve teaching quality, streamline administration, and create exceptional learning experiences for students.
                </p>
              </div>
            </div>

            <div className="space-y-6 pt-12 border-t border-slate-100">
              <div className="text-center">
                <h2 className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold mb-1">Corporate Values</h2>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] font-display">Operational Standards & Disclosures</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Affordable Innovation', desc: 'Making high-tier tech products like coding platforms, astronomical tools, and advanced software models budget-accessible to middle-income regional private schools.' },
                  { title: 'Future Skills Primacy', desc: 'Focusing heavily on vocational readiness, electronics, AI logic, design thinking, and collaborative science modules to align directly with modern National Education Policies.' },
                  { title: 'Long-Term Support Commitment', desc: 'Deploying periodic field audits, technical curriculum upgrades, and direct teacher workshops to preserve the lifetime efficiency of our institutional partners.' }
                ].map((val, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-150 p-8 rounded-2xl text-center space-y-3">
                    <span className="text-indigo-600 font-bold font-mono text-sm leading-none">0{idx + 1}.</span>
                    <strong className="text-slate-[#0f172a] text-sm block font-extrabold font-display">{val.title}</strong>
                    <p className="text-slate-500 text-xs leading-normal">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 pt-12 border-t border-slate-200/80">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold block">Board of Directors</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] font-display mt-1">Academic Leadership team</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {LEADERSHIP_DATA.map((member, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200/60 rounded-3xl p-8 flex flex-col md:flex-row gap-6 items-start premium-card-shadow">
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-24 h-24 rounded-2xl object-cover border border-slate-200 shrink-0 filter brightness-95"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-2.5">
                      <div>
                        <strong className="text-slate-900 text-base block font-bold font-display">{member.name}</strong>
                        <span className="text-indigo-600 text-xs font-mono block mt-0.5">{member.role}</span>
                        <span className="text-slate-400 text-[9.5px] uppercase font-mono tracking-wider block mt-1">{member.experience}</span>
                      </div>
                      <p className="text-slate-500 text-xs leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE: SERVICES CATALOGUE ================= */}
        {currentPage === 'services' && (
          <div id="page-services" className="py-16 px-4 max-w-7xl mx-auto space-y-12 animate-fade-in bg-white border border-slate-200/40 rounded-3xl mt-6">
            <div className="max-w-2xl text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold block bg-indigo-50 px-3 py-1 rounded w-max">Gnosis Core Modules</span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 font-display mt-2">Our Comprehensive School Catalog</h1>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2">
                Forget managing multiple fragmented vendors for student rosters, homework portals, textbooks, and physics kits. Gnosis Edworks provides a single, unified partnership to elevate your entire institution.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Tab Selector Menu */}
              <div className="lg:col-span-4 bg-slate-50 border border-slate-200/80 p-4 rounded-3xl space-y-1">
                {SERVICES_DATA.map((serv) => (
                  <button
                    key={serv.id}
                    onClick={() => setSelectedServiceTab(serv.id)}
                    className={`block w-full text-left px-4 py-3.5 text-xs font-bold transition-all flex items-center justify-between rounded-xl cursor-pointer ${
                      selectedServiceTab === serv.id
                        ? 'bg-[#6366f1] text-white shadow-md'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/85'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {renderServiceIcon(serv.iconName, "w-4 h-4")}
                      <span className="font-display text-xs font-bold">{serv.title}</span>
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${selectedServiceTab === serv.id ? 'translate-x-1 text-white' : 'text-slate-400'}`} />
                  </button>
                ))}
              </div>

              {/* Tab Display Panel Details */}
              <div className="lg:col-span-8 bg-slate-50 border border-slate-200/80 rounded-3xl p-6 md:p-8 space-y-6">
                {SERVICES_DATA.map((s) => {
                  if (s.id !== selectedServiceTab) return null;
                  return (
                    <div key={s.id} className="space-y-6 animate-fade-in text-slate-800">
                      
                      <div className="border-b border-slate-200 pb-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white border border-slate-200 shadow-sm text-indigo-600 rounded-xl flex items-center justify-center">
                            {renderServiceIcon(s.iconName)}
                          </div>
                          <div>
                            <h2 className="text-[#0f172a] text-xl font-bold font-display">{s.title}</h2>
                            <p className="text-slate-500 text-xs sm:text-sm mt-1">{s.description}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Features List */}
                        <div className="space-y-3">
                          <h3 className="text-[#0f172a] font-mono text-xs uppercase tracking-wider font-bold">Key Attributes Included:</h3>
                          <ul className="space-y-2 text-xs text-slate-500">
                            {s.features?.map((f, i) => (
                              <li key={i} className="flex items-start gap-2 text-left">
                                <span className="text-indigo-500 mt-0.5">✔</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Benefits List */}
                        <div className="space-y-3">
                          <h3 className="text-[#0f172a] font-mono text-xs uppercase tracking-wider font-bold">Tangible Outcomes Offered:</h3>
                          <ul className="space-y-2.5 text-slate-500 text-xs">
                            {s.benefits.map((b, i) => (
                              <li key={i} className="flex items-start gap-2 bg-white border border-slate-150 p-3 rounded-xl shadow-xs text-left">
                                <div className="w-4 h-4 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                </div>
                                <span className="text-slate-600 font-semibold">{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Consultation Prompt */}
                      <div className="bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="text-xs text-slate-505 text-left space-y-1">
                          <strong className="text-indigo-900 block font-bold">Interested in deploying {s.title}?</strong>
                          <span className="block text-indigo-750">Setup timelines, customized pricing grids, and live staff reviews are immediately available on demand.</span>
                        </div>
                        <button
                          onClick={() => {
                            setCurrentPage('contact');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-[#6366f1] hover:bg-indigo-600 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-all shrink-0 cursor-pointer shadow-sm"
                        >
                          Request Setup Parameters
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE: PRODUCTS & SANDBOX ================= */}
        {currentPage === 'products' && (
          <div id="page-products" className="py-16 px-4 max-w-7xl mx-auto space-y-12 animate-fade-in bg-white border border-slate-200/40 rounded-3xl mt-6">
            <div className="max-w-2xl text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold block bg-indigo-50 px-3 py-1 rounded w-max">Active Workspaces</span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 font-display mt-2">Gnosis Engineering Playground Suite</h1>
              <p className="text-slate-550 text-xs sm:text-sm mt-3 leading-relaxed">
                Interact with our active software and hardware core simulators down below to test ERP administrative logs, circuit wiring logic gates, or simulated private school institutional financial parameters.
              </p>
            </div>

            <div className="space-y-20">
              
              {/* ERPSimulator Embed */}
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3 text-left">
                  <h2 className="text-[#0f172a] text-xl font-bold font-display">1. Digital School Administrative Panel (ERP & LMS Demo)</h2>
                  <p className="text-xs text-slate-500">
                    Interact directly with the ERP simulator widget to register trial scholarly records, log late fee collection triggers, or simulate teacher grading metrics.
                  </p>
                </div>
                <div className="bg-slate-50 p-4 sm:p-8 rounded-3xl border border-slate-200">
                  <ERPSimulator />
                </div>
              </div>

              {/* STEMSandbox Embed */}
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3 text-left">
                  <h2 className="text-[#0f172a] text-xl font-bold font-display">2. Advanced Engineering Workspace (Robotics & Coding Simulator)</h2>
                  <p className="text-xs text-slate-500">
                    Select distinct sensors, main processing boards, and motor units. Adjust custom sliders to inspect telemetry responses in the developer logbook console interface.
                  </p>
                </div>
                <div className="bg-slate-50 p-4 sm:p-8 rounded-3xl border border-slate-200">
                  <STEMSandbox />
                </div>
              </div>

              {/* ROICalculator Embed */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-10 border-t border-slate-200">
                <div className="lg:col-span-4 space-y-4 text-left">
                  <h2 className="text-[#0f172a] text-xl font-bold font-display">3. Financial Modeling & Business Upgrade Calculator</h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Adjust enrollment indexes and fee levels to simulate how educational revenue performance scales with integrated Gnosis core modules.
                  </p>
                  <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-2xl text-xs text-indigo-900 leading-relaxed">
                    <strong>Corporate Notice:</strong> Modern labs directly allow higher regional tuition parameters on private campuses, instantly offsetting equipment overhead cycles.
                  </div>
                </div>
                <div className="lg:col-span-8 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200">
                  <ROICalculator />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================= PAGE: FRANCHISE ================= */}
        {currentPage === 'franchise' && (
          <div id="page-franchise" className="py-16 px-4 max-w-7xl mx-auto space-y-16 animate-fade-in bg-white border border-slate-200/40 rounded-3xl mt-6">
            <div className="max-w-3xl text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 font-bold block bg-indigo-50 px-3 py-1 rounded w-max">Corporate Partnership</span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 font-display mt-2">Campus Franchise & Operational Licensing</h1>
              <p className="text-slate-505 text-sm leading-relaxed mt-2">
                Establish high-performing academies designed under an elite unified banner. Gnosis delivers a comprehensive franchise framework including full CBSE branding, teacher bootcamps, architectural models, and active ERP technology licensing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Brand Identity & Marketing', desc: 'Ready-to-use admission campaigns, graphic press assets, digital lead funnel configurations, and local search trust optimization.' },
                { title: 'Technical Academic Lab Packs', desc: 'Instant integration of high-spec custom Robotics Labs, Space Science equipment shelves, teacher daily guides, and digital LMS boards.' },
                { title: 'Recruitments & Intels', desc: 'Strict screening protocols for senior educators, daily academic calendars, compliance support, and recurring operational audits.' }
              ].map((pill, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-150 p-8 rounded-2xl space-y-4">
                  <div className="w-10 h-10 bg-[#6366f1] text-white flex items-center justify-center text-sm font-bold font-mono rounded-xl shadow-sm">
                    0{idx + 1}
                  </div>
                  <strong className="text-slate-900 text-lg block font-bold font-display">{pill.title}</strong>
                  <p className="text-slate-500 text-xs leading-relaxed">{pill.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10 border-t border-slate-200/80 items-center">
              <div className="space-y-6 text-left">
                <h3 className="text-slate-900 text-2xl font-bold font-display">Uncompromising Support Framework</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Deciding to open or modernize a private school involves heavy risks regarding recruitment, board clearances, syllabus layouts, and parent reach. Our Franchise blueprint delivers high-quality assets to assure security:
                </p>

                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>State and National accreditation board compliance guides</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Full textbook provisions mapped cleanly for Grades K-10</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>SOP templates for campus logistics and secure child telemetry</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCurrentPage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#6366f1] text-white font-extrabold py-3 px-6 rounded-xl text-xs tracking-wider uppercase shadow-md cursor-pointer whitespace-nowrap block"
                >
                  Send Franchise Request Portfolio
                </button>
              </div>

              <div className="bg-[#0A1128] border border-slate-800 p-8 rounded-3xl text-center text-white relative overflow-hidden flex justify-center py-12">
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-indigo-500/10 rounded-full filter blur-[50px] pointer-events-none"></div>
                <div className="space-y-4 max-w-sm relative z-10">
                  <Award className="w-12 h-12 text-teal-400 animate-spin mx-auto" style={{ animationDuration: '10s' }} />
                  <strong className="text-white text-lg block font-bold font-display">Regional Expansion Zones</strong>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We specialize in establishing high-performing educational franchises across Andhra Pradesh, Karnataka, Telangana, and expanding national sectors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE: INVESTORS ================= */}
        {currentPage === 'investors' && (
          <div id="page-investors" className="py-16 px-4 max-w-7xl mx-auto space-y-16 animate-fade-in bg-white border border-slate-200/40 rounded-3xl mt-6">
            <div className="max-w-2xl text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold block bg-indigo-50 px-3 py-1 rounded w-max">Investor Relations</span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 font-display mt-2">Scaling Modern Regional K-12 EdTech</h1>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2 bg-slate-50 p-4 border-l-4 border-indigo-500 rounded-r-xl">
                Our business units address highly Demanding sectors: regional private schools outside Tier-1 metros. High parent expectations paired with manual administrative overheads represent an exceptionally scalable market opportunity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: '70% Market Uncovered', val: '70%+', desc: 'Most regional schools seek high-spec integrations but lack unified B2B options.' },
                { title: 'Recurring B2B SaaS Fees', val: 'SaaS', desc: 'Secure software recurring revenues from school ERP software & student portals.' },
                { title: 'Lab Supplies Revenue', val: 'Turnkey', desc: 'Substantial profit margins from school purchase orders on physical Robotics kits.' },
                { title: 'Curriculum books', val: 'K-10', desc: 'Reliable yearly book supplies cycles recurring for each registered student.' }
              ].map((hi, i) => (
                <div key={i} className="bg-slate-50 border border-slate-150 p-6 rounded-2xl space-y-2 text-left">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">{hi.title}</span>
                  <p className="text-3xl font-extrabold text-[#6366f1] font-mono mt-1 font-display">{hi.val}</p>
                  <p className="text-slate-550 text-xs leading-normal mt-2">{hi.desc}</p>
                </div>
              ))}
            </div>

            <div className="space-y-6 pt-10 border-t border-slate-250/60">
              <h3 className="text-slate-900 text-2xl font-bold font-display text-left">Frequently Briefed Corporate Inquiries</h3>
              <div className="space-y-4">
                {INVESTOR_FAQS.map((faq, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200/80 p-6 rounded-2xl space-y-2 text-left">
                    <strong className="text-sm font-bold text-indigo-600 block font-mono">Q: {faq.q}</strong>
                    <p className="text-slate-500 text-xs leading-relaxed pl-4 border-l-2 border-indigo-500">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0c1530] p-8 rounded-3xl border border-slate-800 text-white text-center max-w-4xl mx-auto space-y-5">
              <h4 className="text-white text-xl font-bold font-display">Access Private Enterprise Deck & Financial Disclosures</h4>
              <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Accredited VC firms, family office representatives, and corporate education groups can request detailed financial books and operations maps from our Managing Board.
              </p>
              <button
                onClick={() => {
                  setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-teal-400 hover:bg-teal-500 text-slate-950 font-extrabold px-6 py-3 rounded-lg text-xs tracking-wider uppercase cursor-pointer"
              >
                Lodge Investor Deck Request
              </button>
            </div>
          </div>
        )}

        {/* ================= PAGE: BLOG ================= */}
        {currentPage === 'blog' && (
          <div id="page-blog" className="py-16 px-4 max-w-7xl mx-auto space-y-12 animate-fade-in bg-white border border-slate-200/40 rounded-3xl mt-6">
            <div className="max-w-2xl border-b border-slate-100 pb-5 text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-[#6366f1] font-bold block bg-indigo-50 px-3 py-1 rounded w-max">Scientific Insights</span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] font-display mt-2">Academic & School Transformation Review</h1>
              <p className="text-slate-550 text-xs sm:text-sm mt-2 font-medium">
                Read scientific commentaries, pedagogical research, CBSE rule charts, and administrative software studies compiled by Gnosis specialists.
              </p>
            </div>

            {activeBlogId === null ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {BLOG_POSTS.map((post) => (
                  <div key={post.id} className="bg-slate-50 border border-slate-200/45 rounded-3xl overflow-hidden shadow-xs flex flex-col justify-between hover:border-slate-350 transition-all premium-card-shadow">
                    <div>
                      <img src={post.imageUrl} alt={post.title} className="w-full h-44 object-cover filter brightness-95" />
                      <div className="p-6 space-y-3">
                        <span className="text-[10px] font-mono bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded w-max block font-bold uppercase tracking-wider">{post.category}</span>
                        <h2 className="text-slate-900 font-extrabold text-base leading-snug font-display line-clamp-2">{post.title}</h2>
                        <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed">{post.snippet}</p>
                      </div>
                    </div>
                    <div className="p-6 pt-0 mt-4 border-t border-slate-200/50 flex justify-between items-center text-[10px] font-mono text-slate-400">
                      <span>{post.date}</span>
                      <button
                        onClick={() => {
                          setActiveBlogId(post.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-indigo-600 hover:text-indigo-700 font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1 text-xs"
                      >
                        Read Paper <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="max-w-3xl mx-auto space-y-8 animate-fade-in text-left bg-slate-50 p-6 sm:p-10 border border-slate-200 rounded-3xl">
                <button
                  onClick={() => setActiveBlogId(null)}
                  className="bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  ← Back to Scientific Index
                </button>

                {BLOG_POSTS.filter(p => p.id === activeBlogId).map(post => (
                  <article key={post.id} className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded">{post.category}</span>
                        <span className="text-[10px] bg-slate-150 text-slate-500 font-mono px-2 py-0.5 rounded uppercase">{post.readTime}</span>
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display leading-tight">{post.title}</h1>
                      <div className="flex gap-4 items-center text-xs text-slate-505 border-b border-slate-200 pb-4">
                        <span><strong>By:</strong> {post.author}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                      </div>
                    </div>

                    <img src={post.imageUrl} alt={post.title} className="w-full h-80 object-cover rounded-2xl border border-slate-200" />
                    
                    <div className="text-[#334155] text-sm leading-relaxed space-y-6 whitespace-pre-line text-left">
                      {post.content}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= PAGE: CONTACT ================= */}
        {currentPage === 'contact' && (
          <div id="page-contact" className="py-16 px-4 animate-fade-in">
            <div className="max-w-7xl mx-auto bg-white border border-slate-200/40 rounded-3xl p-6 sm:p-10 shadow-sm">
              <ContactPortal />
            </div>
          </div>
        )}

      </main>

      {/* Structural Footer */}
      <Footer setCurrentPage={setCurrentPage} />

    </div>
  );
}

// Simple icons or components needed natively
function ChevronIcon() {
  return (
    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  );
}
