/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId, ServiceDetail } from './types';
import { SERVICES_DATA, LEADERSHIP_DATA, INVESTOR_FAQS, SCHOOL_TESTIMONIALS } from './data';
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
  CheckCircle2, HelpCircle, Star, Phone, School, X, Compass, Globe,
  ArrowUpRight, ShieldCheck, Database, Layers, Sparkles, Activity, FileSpreadsheet, Quote,
  Download, Coins, TrendingUp, BarChart3, PieChart, Calendar, MapPin, Mail, Lock, Info
} from 'lucide-react';

const ECOSYSTEM_CATEGORIES = [
  {
    id: 'school-est',
    title: 'Schools Establishment',
    tag: 'Infrastructure',
    desc: 'End-to-end setting up of modern CBSE/ICSE institutions, from land acquisition protocols, architecture blueprints, administrative licensing approvals, and pre-launch campaigns.',
    spec: 'K-12 Accreditation Framework • Turnkey Layout Design'
  },
  {
    id: 'college-est',
    title: 'Colleges Establishment',
    tag: 'Collegiate Division',
    desc: 'Establishment of premier Intermediate Colleges and Higher Degree institutions featuring modern laboratories, regulatory compliance mapping, and integrated faculty onboarding.',
    spec: 'UGC & State Board Alignments • Science & Commerce Labs'
  },
  {
    id: 'uni-dev',
    title: 'Universities Development',
    tag: 'Mega Campus',
    desc: 'Comprehensive multi-disciplinary university layouts, administrative academic guidelines, accreditation mappings, research labs setups, and national level placement networks.',
    spec: 'NAAC A+ Preparation • Autonomous System Framework'
  },
  {
    id: 'inter-coll',
    title: 'Intermediate Colleges',
    tag: 'Pre-University',
    desc: 'Specialized 10+2 system institutes designed to emphasize dual-track learning, integrating rigorous board examinations prep with high-tech computational engineering workshops.',
    spec: 'CBSE / State Intermediate Syllabi • Modern Coding integration'
  },
  {
    id: 'train-inst',
    title: 'Training Institutes',
    tag: 'Vocational Hubs',
    desc: 'High-performance skill centers empowering educators and specialized corporate tutors with new-age cognitive methodologies, automated administrative tools, and STEM curricula.',
    spec: 'Pedagogical Certifications • Annual Skill Audits'
  },
  {
    id: 'erp-sys',
    title: 'SaaS ERP Systems',
    tag: 'Operations SaaS',
    desc: 'Enterprise-grade cloud ERP platform consolidating student rosters, admission funnels, automated billing ledgers, staff attendance systems, and parental micro-portals.',
    spec: '99.9% Uptime SLA • Automated Fee Reminders'
  },
  {
    id: 'stud-mgmt',
    title: 'Student Management',
    tag: 'Information Hub',
    desc: 'Single-source-of-truth database securely recording academic progress metrics, behavioral logs, extracurricular milestones, and biometric or RFID transit tracking integrations.',
    spec: 'HIPAA & GDPR Grade Cryptography • Dynamic Analytics Dashboard'
  },
  {
    id: 'dig-learn',
    title: 'Digital Learning',
    tag: 'SaaS LMS',
    desc: 'Interactive Learning Management System supporting smart flipped-class rooms, custom e-books, micro-assessments with instant grading, and real-time student discussion boards.',
    spec: 'React-Native Mobile App Companion • Rich Multimedia Assets'
  },
  {
    id: 'acad-pub',
    title: 'Academic Publishing',
    tag: 'Content Division',
    desc: 'National publishing house designing premium, highly engaging academic literature and worksheets ensuring profound visual retention of core sciences and mathematical fields.',
    spec: 'Over 200,500+ Yearly Prints • NEP-2020 Compliant Books'
  },
  {
    id: 'content-dev',
    title: 'Books & Expert Content',
    tag: 'Intellectual Property',
    desc: 'Systemic grade-wise pedagogical textbooks (Grades K-10) pre-loaded with interactive QR codes directing students to smart laboratory homework exercises and AI challenges.',
    spec: 'CBSE, ICSE, and Board Mappable • Level-Specific Guides'
  },
  {
    id: 'inst-consult',
    title: 'Institutional Consultancy',
    tag: 'Executive Strategy',
    desc: 'Strategic expansion consultancy advising institutional boards on fee structure optimization, strategic growth roadmaps, capital allocations, and local community outreach setups.',
    spec: 'Proven ROI metrics within 18 Months • Advisory Seat Allocation'
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceTab, setSelectedServiceTab] = useState('erp');
  const [ecosystemFilter, setEcosystemFilter] = useState('');
  
  // Custom states for interactive metrics
  const [roiStudentCount, setRoiStudentCount] = useState(500);
  const [roiMonthlyFee, setRoiMonthlyFee] = useState(1500);

  // Active timeline node state
  const [activeTimelineYear, setActiveTimelineYear] = useState<string>('2025');

  // Investment form states
  const [investorName, setInvestorName] = useState('');
  const [investorFirm, setInvestorFirm] = useState('');
  const [allocationBracket, setAllocationBracket] = useState('₹50 Lakhs - ₹2 Crores');
  const [investorEmail, setInvestorEmail] = useState('');
  const [investorPhone, setInvestorPhone] = useState('');
  const [investmentMessage, setInvestmentMessage] = useState('');
  const [investorSubmitStatus, setInvestorSubmitStatus] = useState<string | null>(null);

  // PDF download mock states
  const [pdfDownloadPercent, setPdfDownloadPercent] = useState<number | null>(null);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  // Home Page Interaction State
  const [activeCoreStrength, setActiveCoreStrength] = useState<string>('infrastructure');

  // Global search implementation
  const handleSearchOnSite = () => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    const results: { title: string; page: PageId; snippet: string; type: string }[] = [];

    // Search Ecosystem Categories
    ECOSYSTEM_CATEGORIES.forEach(cat => {
      if (cat.title.toLowerCase().includes(query) || cat.desc.toLowerCase().includes(query)) {
        results.push({
          title: cat.title,
          page: 'products',
          snippet: cat.desc,
          type: 'Ecosystem Category'
        });
      }
    });

    // Search Services
    SERVICES_DATA.forEach(s => {
      if (s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)) {
        results.push({
          title: s.title,
          page: 'services',
          snippet: s.description,
          type: 'Corporate Solution'
        });
      }
    });

    // Search Directors
    LEADERSHIP_DATA.forEach(d => {
      if (d.name.toLowerCase().includes(query) || d.bio.toLowerCase().includes(query)) {
        results.push({
          title: d.name,
          page: 'about',
          snippet: d.bio,
          type: 'Board Member'
        });
      }
    });

    return results;
  };

  const searchResults = handleSearchOnSite();

  // Handle PDF prospectus download simulation
  const triggerPdfDownload = () => {
    if (pdfDownloadPercent !== null) return;
    setPdfSuccess(false);
    setPdfDownloadPercent(0);
    
    const interval = setInterval(() => {
      setPdfDownloadPercent(prev => {
        if (prev === null) return null;
        if (prev >= 100) {
          clearInterval(interval);
          setPdfSuccess(true);
          setTimeout(() => {
            setPdfDownloadPercent(null);
          }, 3500);
          return 100;
        }
        return prev + 20;
      });
    }, 250);
  };

  // Submit investor request flow
  const handleInvestorFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!investorName || !investorEmail || !investorPhone) {
      setInvestorSubmitStatus('Incomplete: Essential credential variables must be supplied.');
      return;
    }

    setInvestorSubmitStatus('SECURE_CONNECT_ESTABLISHING');
    setTimeout(() => {
      setInvestorSubmitStatus('COMPLETE');
      setInvestorName('');
      setInvestorFirm('');
      setInvestorEmail('');
      setInvestorPhone('');
      setInvestmentMessage('');
    }, 1500);
  };

  // List of elite floating business verticals displayed on hero page
  const coreStrengths = [
    {
      id: 'infrastructure',
      title: 'Infrastructure & Setup',
      icon: <Building2 className="w-5 h-5 text-[#D4AF37]" />,
      snippet: 'Schools, colleges, or autonomous research universities built under direct institutional consultation.',
      badge: 'Tier 1 Quality Cert'
    },
    {
      id: 'erp',
      title: 'Unified ERP Software',
      icon: <Database className="w-5 h-5 text-[#D4AF37]" />,
      snippet: 'Automated rosters, exam ledgers, real-time fee reconciliations, and instant parent notifications.',
      badge: '99.9% Cloud SLA'
    },
    {
      id: 'labs',
      title: 'Advanced STEM Centers',
      icon: <Cpu className="w-5 h-5 text-[#D4AF37]" />,
      snippet: 'CBSE grade level coding labs, custom robotics kits, and real-time night-sky camera planetariums.',
      badge: 'Future Vocational Spec'
    },
    {
      id: 'publishing',
      title: 'National Publishing House',
      icon: <BookOpen className="w-5 h-5 text-[#D4AF37]" />,
      snippet: 'NEP-2020 Compliant textbooks and grade activity binders delivering optimized retainment factors.',
      badge: 'Over 200,000 prints'
    }
  ];

  return (
    <div className="bg-[#071426] text-slate-100 min-h-screen flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-white overflow-x-hidden">
      
      {/* Premium Corporate Top Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        openSearchOverlay={() => setSearchOpen(true)}
      />

      {/* Futuristic Search Index Overlay */}
      {searchOpen && (
        <div id="global-search-overlay-modal" className="fixed inset-0 bg-[#071426]/85 backdrop-blur-md z-50 flex justify-center pt-24 px-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0B1F3A] border border-[#D4AF37]/40 rounded-2xl w-full max-w-2xl max-h-[75vh] flex flex-col overflow-hidden shadow-2xl shadow-black/80"
          >
            <div className="p-4 border-b border-[#D4AF37]/20 flex items-center gap-3 bg-[#071426]">
              <Search className="w-5 h-5 text-[#D4AF37]" />
              <input
                type="text"
                placeholder="Search categories, financial briefs, directors, operations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-white outline-none text-base font-medium placeholder-slate-400 font-display"
                autoFocus
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto divide-y divide-slate-800">
              {searchQuery.trim() === '' ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  <span className="font-mono text-[#D4AF37] block mb-2">GNOSIS CORPORATE INDEX QUERY TERMINAL</span>
                  Type keywords above to dynamically scan global infrastructure lists, curriculum catalogs, academic boards, or compliance briefs.
                </div>
              ) : searchResults.length > 0 ? (
                searchResults.map((result, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setCurrentPage(result.page);
                      setSearchOpen(false);
                      setSearchQuery('');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-4 hover:bg-[#D4AF37]/10 transition-colors cursor-pointer group text-left"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-mono text-[#D4AF37] font-semibold">{result.type}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#D4AF37] transition-all" />
                    </div>
                    <strong className="text-white text-sm block font-display">{result.title}</strong>
                    <p className="text-slate-350 text-xs mt-1 line-clamp-1">{result.snippet}</p>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No matching files registered for query "<strong>{searchQuery}</strong>". Retry keywords (e.g. ERP, CBSE, Madhusudhana, University).
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Main Core Router */}
      <main className="flex-grow">
        
        {/* ================= PAGE: HOME ================= */}
        {currentPage === 'home' && (
          <div id="page-home" className="animate-fade-in luxury-dark-bg">
            
            {/* ULTRA-PREMIUM FUTURISTIC HERO SECTION */}
            <section className="relative pt-10 pb-24 lg:pt-12 lg:pb-28 overflow-hidden border-b border-[#D4AF37]/10 bg-gradient-to-b from-[#0B1F3A] to-[#071426]">
              {/* Soft glow systems */}
              <div className="glow-spot-gold top-10 left-10"></div>
              <div className="glow-spot-gold bottom-10 right-10"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  
                  {/* Left Column Text & Elite Corporate Intro */}
                  <div className="lg:col-span-7 space-y-8 text-left">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] rounded-full px-4 py-1.5 text-xs font-mono font-bold tracking-widest uppercase"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#D4AF37]" />
                      <span>National Indian Infrastructure Conglomerate</span>
                    </motion.div>
 
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="space-y-4"
                    >
                      <h1 className="text-4xl sm:text-5xl lg:text-6.5xl font-extrabold tracking-tight font-display text-white leading-[1.12]">
                        Building the <br />
                        <span className="text-gold-gradient block mt-1">
                          Future of Education
                        </span>
                        Infrastructure Across India
                      </h1>
                      <p className="text-slate-300 font-sans text-sm sm:text-base leading-relaxed max-w-xl">
                        GNOSISEDWORKS PRIVATE LIMITED empowers premier regional educational institutions through academic infrastructure development, integrated ERP SaaS architectures, scholarly textbook publishing, strategic legal consultancy, and national-level school investment pipelines.
                      </p>
                    </motion.div>
 
                    {/* B2B Action Buttons with Gold accents */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="flex flex-col sm:flex-row items-center gap-4 pt-4"
                    >
                      <button
                        onClick={() => {
                          setCurrentPage('products');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto bg-gradient-to-r from-[#D4AF37] to-[#F5D061] hover:from-[#F5D061] hover:to-[#D4AF37] text-[#0B1F3A] font-extrabold px-8 py-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/15 cursor-pointer hover:scale-[1.02] transition-all tracking-wider uppercase font-display"
                      >
                        <span>Explore Education Ecosystem</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setCurrentPage('investors');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto bg-[#071426] border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/15 hover:border-[#D4AF37] hover:text-white font-extrabold px-8 py-4 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer uppercase font-display tracking-wider"
                      >
                        <span>Investor Desk</span>
                        <Coins className="w-4 h-4" />
                      </button>
                    </motion.div>

                  </div>
 
                  {/* Right Column: Interactive Core Strength Showcase Display */}
                  <div className="lg:col-span-5 relative mt-6 lg:mt-0">
                    <div className="absolute inset-0 bg-[#D4AF37]/5 rounded-3xl filter blur-xl"></div>
                    <div className="glass-card-premium p-6 sm:p-8 rounded-3xl relative z-10 space-y-6">
                      <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <span className="text-[10px] font-mono tracking-widest uppercase text-[#D4AF37] font-semibold">GLOBAL STRENGTH CONSOLE</span>
                        <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
                      </div>

                      <div className="space-y-4">
                        {coreStrengths.map(strength => {
                          const isActive = activeCoreStrength === strength.id;
                          return (
                            <div
                              key={strength.id}
                              onClick={() => setActiveCoreStrength(strength.id)}
                              className={`p-4 rounded-xl border transition-all cursor-pointer text-left ${isActive ? 'bg-[#0B1F3A] border-[#D4AF37]/60 shadow-md shadow-[#D4AF37]/5' : 'bg-[#071426]/40 border-white/5 hover:bg-white/5'}`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2.5 font-bold text-white font-display text-sm">
                                  {strength.icon}
                                  <span>{strength.title}</span>
                                </div>
                                <span className="text-[8px] font-mono font-semibold tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded-full uppercase">{strength.badge}</span>
                              </div>
                              <p className="text-slate-300 text-xs leading-relaxed pl-7">{strength.snippet}</p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="bg-[#071426] p-3 rounded-xl border border-white/5 text-[10px] font-mono text-center text-slate-400">
                        Operational Status Level: <span className="text-emerald-400 font-extrabold uppercase">● Active Indian Network</span>
                      </div>
                    </div>
                  </div>
 
                </div>
              </div>
            </section>

            {/* HIGH-END NATIONAL STATS BOARD (4 Animated Metrics Display) */}
            <section className="bg-[#071426] py-16 border-y border-[#D4AF37]/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { value: '500+', label: 'Institutional Vision', desc: 'Active pipeline establishers & ERP modernization target partners across Tier-2/3 sectors.' },
                    { value: '10+', label: 'States Expansion', desc: 'Expanding beyond AP, Karnataka, and Telangana into cohesive national deployment zones.' },
                    { value: '1M+', label: 'Students Impacted', desc: 'Indian scholars achieving technological literacy through our smart vocational lab blueprints.' },
                    { value: '100+', label: 'Investor Opportunities', desc: 'Structured direct-equity setups with protected long-term growth yields.' }
                  ].map((stat, idx) => (
                    <div key={idx} className="space-y-2 text-center p-6 bg-[#0B1F3A]/40 border border-[#D4AF37]/10 rounded-2xl relative overflow-hidden group hover:border-[#D4AF37]/40 transition-colors">
                      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"></div>
                      <span className="block text-3xl sm:text-5xl font-extrabold text-[#D4AF37] font-display tracking-tight">{stat.value}</span>
                      <strong className="block text-white text-xs sm:text-sm font-semibold tracking-wide font-display mt-2">{stat.label}</strong>
                      <p className="text-slate-450 text-[11px] leading-relaxed max-w-xs mx-auto text-slate-300 mt-1">{stat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* THE FLOATING 6-VERTICAL CARDS GRID */}
            <section className="py-24 bg-gradient-to-b from-[#071426] to-[#0B1F3A] relative">
              <div className="glow-spot-gold top-1/3 left-1/2 -translate-x-1/2"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center space-y-4 mb-16">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-4 py-1.5 rounded-full">National Operations</span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">Empowering Indian Education Ecosystem</h2>
                  <p className="text-slate-300 max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed">
                    Bringing elite institution modernization parameters, custom B2B SaaS software, and direct investment opportunities to schools, colleges, and university expansions across emerging Indian markets.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { id: 'school', title: 'Schools Establishment', icon: <School className="w-5 h-5" />, desc: 'Licensing clearances, landscape layout mapping, smart classroom blueprint setups, and high-convert admissions funnel campaigns.' },
                    { id: 'college', title: 'Colleges Establishment', icon: <Building2 className="w-5 h-5" />, desc: 'Structuring pre-university intermediate campuses and undergraduate institutes adhering to strict regulatory compliance parameters.' },
                    { id: 'uni', title: 'Universities Development', icon: <Award className="w-5 h-5" />, desc: 'Megacampus architectural design, autonomous board setups, multi-disciplinary science facilities, and affiliation approvals.' },
                    { id: 'erp', title: 'ERP Solutions', icon: <Database className="w-5 h-5" />, desc: 'Deploying high-performing student roster software registers, exam logs calculators, automated collection, and parent messaging APIs.' },
                    { id: 'publishing', title: 'Academic Publishing', icon: <BookOpen className="w-5 h-5" />, desc: 'Publishing textbooks, workbook binders, and NEP-2020 diagnostic sheets packed with digital interactive support sheets.' },
                    { id: 'consulting', title: 'Institutional Consultancy', icon: <Users className="w-5 h-5" />, desc: 'Strategic advisory auditing, comprehensive teacher onboarding bootcamps, and budget ROI modeling to support board trustees.' }
                  ].map((card, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setCurrentPage('products');
                        setEcosystemFilter(card.title);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="glass-card-premium p-8 rounded-3xl relative overflow-hidden text-left flex flex-col justify-between group cursor-pointer"
                    >
                      <div className="space-y-4">
                        <div className="w-12 h-12 bg-[#0B1F3A] border border-[#D4AF37]/35 rounded-xl flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0B1F3A] transition-all duration-300">
                          {card.icon}
                        </div>
                        <h3 className="text-white text-lg font-bold font-display tracking-wide">{card.title}</h3>
                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-4">{card.desc}</p>
                      </div>
                      
                      <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-[#D4AF37] group-hover:text-white transition-colors">
                        <span>Inspect Integration Model</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* THE PROMOTER SPOKESPERSON BOARD MESSAGE */}
            <section className="py-24 bg-[#071426] border-t border-[#D4AF37]/15 relative">
              <div className="glow-spot-gold bottom-0 left-1/4"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-gradient-to-r from-[#0B1F3A] to-[#071426] rounded-3xl border border-[#D4AF37]/30 text-white p-8 md:p-14 overflow-hidden shadow-2xl relative">
                  
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-8 space-y-6 text-left">
                      <span className="text-[10px] text-[#D4AF37] font-mono font-bold tracking-widest uppercase block bg-[#D4AF37]/10 border border-[#D4AF37]/30 w-max px-3 py-1 rounded">
                        Promoter Desk Briefing
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                        "Enabling institutional agility and secure academic growth is our primary national directive."
                      </h3>
                      <blockquote className="text-slate-300 text-sm sm:text-base italic leading-relaxed pl-4 border-l-2 border-[#D4AF37]">
                        “Comprehensive school development is fragmented across different contractors for land, technology licensing, and book publishing. We unify the complete educational business lifecycle under one secure corporate ledger.”
                      </blockquote>
                      <div className="space-y-1">
                        <strong className="text-white text-base block font-bold font-display">Dr. Y. Madhusudhana Reddy</strong>
                        <span className="text-[#D4AF37] text-xs font-mono block">Founder, Spokesperson & Managing Director • GNOSISEDWORKS PRIVATE LIMITED</span>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={() => {
                            setCurrentPage('about');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-transparent border border-[#D4AF37]/45 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B1F3A] hover:scale-102 font-bold px-6 py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase font-display tracking-widest"
                        >
                          <span>View Promoter Desk</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="lg:col-span-4 flex justify-center relative">
                      <div className="absolute inset-0 bg-[#D4AF37]/10 rounded-2xl filter blur-sm"></div>
                      <img
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=350&h=350"
                        alt="Dr. Y. Madhusudhana Reddy Chairman photo"
                        className="w-56 h-56 md:w-64 md:h-64 rounded-3xl border border-[#D4AF37]/40 object-cover shadow-2xl relative z-10 filter hover:brightness-105 transition-all"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

        {/* ================= PAGE: ABOUT US ================= */}
        {currentPage === 'about' && (
          <div id="page-about" className="py-20 px-4 max-w-7xl mx-auto space-y-20 animate-fade-in secondary-dark-bg border border-[#D4AF37]/15 rounded-3xl mt-6">
            
            {/* Header / Intro Desk */}
            <div className="space-y-4 text-left max-w-3xl mr-auto">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-4 py-1.5 rounded-full inline-block">
                Promoter Profile & Mandate
              </span>
              <h1 className="text-3xl md:text-5.5xl font-extrabold text-[#D4AF37] font-display">
                Visionary Governance & Strategic Indian Education
              </h1>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed mt-2">
                GNOSISEDWORKS PRIVATE LIMITED is registered under Indian corporate mandates, established to establish and operate end-to-end schools, intermediate academies, multi-disciplinary science colleges, and unified ERP frameworks.
              </p>
            </div>

            {/* Promoters Chairman Desk detailed quote view */}
            <div className="glass-card-premium p-8 md:p-12 rounded-3xl text-left space-y-6">
              <span className="text-[10px] text-[#D4AF37] font-mono font-bold tracking-widest uppercase block bg-[#D4AF37]/10 border border-[#D4AF37]/30 w-max px-3 py-1 rounded">
                Governing Board Address
              </span>
              <p className="text-slate-200 text-sm md:text-base leading-relaxed">
                "Our business addresses the profound tier separation in Indian regional education. Students in minor towns of South India deserve equal computational intelligence models, experimental science laboratories, and high-fidelity literature as metropolitan centers. We partner directly with local trustees and corporate investors to make elite structural establishment scalable, legally clean, and financially highly profitable."
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4 border-t border-white/5">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#0B1F3A] font-extrabold text-base">
                    YM
                  </div>
                  <div>
                    <h3 className="text-white font-extrabold text-base font-display">Dr. Y. Madhusudhana Reddy</h3>
                    <span className="text-[#D4AF37] text-xs font-mono">Managing Director & Infrastructure Consultant</span>
                  </div>
                </div>
                <div className="sm:ml-auto text-xs text-slate-400 font-mono">
                  CIN: U85100AP2026PTC239840 • Andhra Board
                </div>
              </div>
            </div>

            {/* Vision and Mission Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#0B1F3A] border border-[#D4AF37]/25 p-8 rounded-3xl space-y-4 text-left">
                <div className="w-10 h-10 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center rounded-xl">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-white text-lg font-bold font-display tracking-wide uppercase">Corporate Vision</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  To serve as India’s highest-tier comprehensive infrastructure partner, modernizing over five hundred regional campuses with high-spec vocational labs, paperless administrative ERP registers, and robust capital security frameworks.
                </p>
              </div>

              <div className="bg-[#0B1F3A] border border-[#D4AF37]/25 p-8 rounded-3xl space-y-4 text-left">
                <div className="w-10 h-10 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center rounded-xl">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-white text-lg font-bold font-display tracking-wide uppercase">Institutional Mission</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  To eliminate systemic service fragmentation in regional education. We achieve standard academic growth by supplying textbooks, turnkey coding laboratories, and student information systems from a single, reliable central balance sheet.
                </p>
              </div>
            </div>

            {/* THE ROADMAP TIMELINE */}
            <div className="space-y-8 pt-12 border-t border-[#D4AF37]/20">
              <div className="text-left space-y-2">
                <span className="text-xs font-mono uppercase text-[#D4AF37] block font-bold">Consolidated Expansion Protocol</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display">Future Evolution Timeline</h2>
              </div>

              {/* Selector path */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-xl text-xs font-mono">
                {[
                  { year: '2025', label: 'Launch & Trust' },
                  { year: '2026', label: 'Outreach & State' },
                  { year: '2028', label: 'Mega Ecosystem' }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTimelineYear(item.year)}
                    className={`py-3 rounded-lg border text-center transition-all cursor-pointer ${activeTimelineYear === item.year ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5D061] text-[#0B1F3A] border-[#D4AF37] font-extrabold' : 'bg-[#0B1F3A] border-white/5 text-slate-400 hover:border-slate-500'}`}
                  >
                    <span className="block font-bold text-sm">{item.year}</span>
                    <span className="text-[9px] uppercase tracking-wider hidden sm:block mt-0.5">{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Detailed roadmap node */}
              <div className="glass-card-premium p-8 rounded-3xl text-left border-l-4 border-l-[#D4AF37] animate-fade-in">
                {activeTimelineYear === '2025' && (
                  <div className="space-y-4">
                    <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] font-mono font-bold uppercase py-1 px-2 rounded">Phase 1: Institutional Foundation</span>
                    <h3 className="text-white text-lg sm:text-xl font-bold font-display">Bootstrapping and Core Regional Trust Framework</h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Establishing the absolute standard legal entity setup of GNOSISEDWORKS PRIVATE LIMITED in Andhra Pradesh. Launching the early pilot suite of ERP software integrations on 50 private partner campuses and rolling out our baseline ICSE/CBSE textbook prints.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-400 mt-4 font-mono">
                      <span className="flex items-center gap-1.5"><CheckSquare className="w-4 h-4 text-[#D4AF37]" /> Core ERP Modules Setup Complete</span>
                      <span className="flex items-center gap-1.5"><CheckSquare className="w-4 h-4 text-[#D4AF37]" /> Academic Publishers Licences Lock</span>
                    </div>
                  </div>
                )}
                {activeTimelineYear === '2026' && (
                  <div className="space-y-4">
                    <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] font-mono font-bold uppercase py-1 px-2 rounded">Phase 2: National Operations Expansions</span>
                    <h3 className="text-white text-lg sm:text-xl font-bold font-display">Integrated Smart Laboratories & Multistate Outreach</h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Extending unified school franchise pipelines to Karnataka and Tamil Nadu. Deploying turn-key computer sciences coding hubs and astro night-sky telescopes. Increasing student registry database transactions to over one million active concurrent metrics.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-400 mt-4 font-mono">
                      <span className="flex items-center gap-1.5"><CheckSquare className="w-4 h-4 text-[#D4AF37]" /> IoT Labs hardware deliveries active</span>
                      <span className="flex items-center gap-1.5"><CheckSquare className="w-4 h-4 text-[#D4AF37]" /> Multi-state Regional Offices clearance</span>
                    </div>
                  </div>
                )}
                {activeTimelineYear === '2028' && (
                  <div className="space-y-4">
                    <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] font-mono font-bold uppercase py-1 px-2 rounded">Phase 3: National Corporate Scale</span>
                    <h3 className="text-white text-lg sm:text-xl font-bold font-display">Mega University Campuses Development & Capital Pipeline</h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Launching the first major self-accredited Autonomous State University blueprints. Establishing full-tier, closed-loop school franchises. Empowering foreign academic capital inflows under official Indian venture and corporate governance parameters.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-400 mt-4 font-mono">
                      <span className="flex items-center gap-1.5"><CheckSquare className="w-4 h-4 text-[#D4AF37]" /> Global sovereign capital allocations aligned</span>
                      <span className="flex items-center gap-1.5"><CheckSquare className="w-4 h-4 text-[#D4AF37]" /> NAAC A+ standard setups locked</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Directors Profile Section */}
            <div className="space-y-8 pt-12 border-t border-[#D4AF37]/20">
              <div className="text-left">
                <span className="text-xs font-mono uppercase text-[#D4AF37] block font-bold">Governing Trustees</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">Academic Board of Directors</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {LEADERSHIP_DATA.map((member, idx) => (
                  <div key={idx} className="bg-[#0B1F3A] border border-[#D4AF37]/20 rounded-3xl p-8 flex flex-col md:flex-row gap-6 items-start hover:border-[#D4AF37]/50 transition-all shadow-md">
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-24 h-24 rounded-2xl object-cover border border-[#D4AF37]/40 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-2 text-left">
                      <div>
                        <strong className="text-white text-base block font-bold font-display">{member.name}</strong>
                        <span className="text-[#D4AF37] text-xs font-mono block mt-0.5">{member.role}</span>
                        <span className="text-slate-400 text-[9px] uppercase font-mono tracking-wider block mt-1">{member.experience}</span>
                      </div>
                      <p className="text-slate-300 text-xs leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= PAGE: EDUCATION ECOSYSTEM SHOWCASE (Products) ================= */}
        {currentPage === 'products' && (
          <div id="page-products" className="py-20 px-4 max-w-7xl mx-auto space-y-16 animate-fade-in secondary-dark-bg border border-[#D4AF37]/15 rounded-3xl mt-6">
            
            {/* Header Desk */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-4 py-1.5 rounded-full block w-max">
                  Ecosystem Repository
                </span>
                <h1 className="text-3xl md:text-5.5xl font-extrabold text-[#D4AF37] font-display">
                  National Education Ecosystem Showcase
                </h1>
                <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mt-1 leading-relaxed">
                  GNOSISEDWORKS PRIVATE LIMITED coordinates and expands eleven distinct operational avenues representing high-growth infrastructure, legal, publishing, and digital SaaS software models in India.
                </p>
              </div>

              {/* Filtering Keyword search */}
              <div className="bg-[#0B1F3A] border border-[#D4AF37]/30 rounded-xl px-3 py-1.5 flex items-center gap-2 max-w-sm w-full shrink-0">
                <Search className="w-4 h-4 text-[#D4AF37]" />
                <input
                  type="text"
                  placeholder="Filter category..."
                  value={ecosystemFilter}
                  onChange={(e) => setEcosystemFilter(e.target.value)}
                  className="bg-transparent text-white outline-none text-xs w-full placeholder-slate-400 font-sans"
                />
                {ecosystemFilter && (
                  <button onClick={() => setEcosystemFilter('')} className="text-slate-400 hover:text-white text-xs">
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Grid display */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ECOSYSTEM_CATEGORIES.filter(cat => {
                if (!ecosystemFilter) return true;
                return cat.title.toLowerCase().includes(ecosystemFilter.toLowerCase()) || cat.tag.toLowerCase().includes(ecosystemFilter.toLowerCase());
              }).map((item, idx) => (
                <div key={idx} className="glass-card-premium p-6 rounded-2xl text-left flex flex-col justify-between hover:border-[#D4AF37]/65 transition-all">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-[#071426] p-2 rounded-lg border border-white/5">
                      <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider font-extrabold">{item.tag}</span>
                      <span className="text-[8px] font-mono text-slate-400">Node Ref #0{idx+1}</span>
                    </div>
                    <h3 className="text-white text-base font-extrabold tracking-wide font-display">{item.title}</h3>
                    <p className="text-slate-300 text-xs leading-normal">{item.desc}</p>
                  </div>

                  <div className="bg-[#071426] p-2.5 rounded-lg border border-[#D4AF37]/15 text-[9px] font-mono text-slate-400 mt-4 leading-none">
                    SPECIFICATION: {item.spec}
                  </div>
                </div>
              ))}
            </div>

            {/* Embed widgets room divider */}
            <div className="border-t border-[#D4AF37]/15 pt-16 text-left space-y-12">
              <div>
                <span className="text-xs font-mono text-[#D4AF37] font-bold block uppercase">Interactive Engineering Prototypes</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display mt-0.5">Test our Operational Simulators</h2>
                <p className="text-slate-350 text-xs sm:text-sm mt-1 max-w-xl">
                  Try out the live web modules representing database student ledgers and hardware circuit blocks to perceive how we eliminate operational redundancies.
                </p>
              </div>

              {/* ERP Simulator */}
              <div className="bg-[#0B1F3A]/40 p-6 sm:p-10 rounded-3xl border border-[#D4AF37]/20 relative">
                <div className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase text-[#D4AF37] font-mono">NODE_DEMO_0F</div>
                <h3 className="text-white text-lg font-bold font-display mb-4">1. Digital School Administrative Panel (ERP Demo)</h3>
                <ERPSimulator />
              </div>

              {/* STEM Sandbox */}
              <div className="bg-[#0B1F3A]/40 p-6 sm:p-10 rounded-3xl border border-[#D4AF37]/20 relative">
                <div className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase text-[#D4AF37] font-mono">PCB_DEMO_2A</div>
                <h3 className="text-white text-lg font-bold font-display mb-4">2. Advanced Engineering Workspace (Coding/Robotics Demo)</h3>
                <STEMSandbox />
              </div>

              {/* ROI Calculator */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#0B1F3A]/40 p-6 sm:p-10 rounded-3xl border border-[#D4AF37]/20">
                <div className="lg:col-span-4 space-y-4">
                  <h3 className="text-white text-lg font-bold font-display">3. Institutional Yield Estimator</h3>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Configure student registrations and baseline fee targets to inspect calculated recovery yields enabled by our paperless registers.
                  </p>
                  <div className="bg-[#071426] border border-[#D4AF37]/20 p-4 rounded-xl text-[11px] text-slate-350 leading-relaxed font-mono">
                    <span className="text-[#D4AF37] font-extrabold uppercase block mb-1">CAPITAL REPORT BRIEFING</span>
                    Modern computer centers allow board trustees to institute healthy technology fees, compensating hardware kit allocations inside eighteen calendar months.
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <ROICalculator />
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= PAGE: INVESTOR DESK ================= */}
        {currentPage === 'investors' && (
          <div id="page-investors" className="py-20 px-4 max-w-7xl mx-auto space-y-16 animate-fade-in secondary-dark-bg border border-[#D4AF37]/15 rounded-3xl mt-6">
            
            {/* Header Desk */}
            <div className="text-left space-y-3 max-w-3xl mr-auto">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-4 py-1.5 rounded-full inline-block">
                Investor Relations Division
              </span>
              <h1 className="text-3xl md:text-5.5xl font-extrabold text-white font-display">
                Partner in the Future of Education
              </h1>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                GNOSISEDWORKS PRIVATE LIMITED bridges the critical infrastructure gaps of Tier-2 and Tier-3 private campuses. Strategic school setups, physical kit prints, and B2B SaaS recurring parameters outline high-growth investment portfolios across South India.
              </p>
            </div>

            {/* Market Opportunity grid statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Uncovered Sector', value: '70%+', desc: 'Most regional Indian institutions require digital integration but lack unified procurement channels.' },
                { label: 'Uptime Reliability', value: '99.9%', desc: 'Cloud SaaS databases assure multi-term operational stability and secure records.' },
                { label: 'Compound Yield', value: '3.5x', desc: 'Tuition fees scale recursively once advanced Robotics telescope centers are active on campus.' },
                { label: 'Strategic Reach', value: '1M+ Future', desc: 'Unlocking massive student networks representing significant developmental potential.' }
              ].map((hi, i) => (
                <div key={i} className="bg-[#0B1F3A] border border-[#D4AF37]/20 p-6 rounded-2xl space-y-2 text-left relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#D4AF37]/5 rounded-bl-full"></div>
                  <span className="text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-wider block">{hi.label}</span>
                  <p className="text-3xl font-extrabold text-white font-mono mt-1 font-display">{hi.value}</p>
                  <p className="text-slate-300 text-xs leading-normal mt-2">{hi.desc}</p>
                </div>
              ))}
            </div>

            {/* Strategic growth details block */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-8 border-t border-white/5">
              
              {/* Left strategic values */}
              <div className="lg:col-span-6 text-left space-y-6">
                <h3 className="text-white text-2xl font-bold font-display flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-[#D4AF37]"></span>
                  Capital Allocation & Business Strategy
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Our operational architecture safeguards investor equities through balanced allocations across three high-yielding vectors:
                </p>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#0B1F3A] border border-white/5 space-y-1">
                    <strong className="text-white text-sm block font-semibold font-display">1. Recurring Software SaaS Licences</strong>
                    <p className="text-slate-400 text-xs">High-margin yearly software subscriptions secured through multi-term school administrative ERP & LMS contracts.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0B1F3A] border border-white/5 space-y-1">
                    <strong className="text-white text-sm block font-semibold font-display">2. Hard Equipment Purchase Orders</strong>
                    <p className="text-[#D4AF37] text-xs font-semibold">Immediate, robust margin yields arising from turnkey computer robotics labs and telescope shelf installations.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0B1F3A] border border-white/5 space-y-1">
                    <strong className="text-white text-sm block font-semibold font-display">3. Yearly Academic Content Publishing</strong>
                    <p className="text-slate-400 text-xs font-semibold">Consistent, recurring revenue cycles from grade syllabus textbooks matched to student counts every summer term.</p>
                  </div>
                </div>
              </div>

              {/* Right column: High-Tech Interactive SVG Investment Chart */}
              <div className="lg:col-span-6 glass-card-premium p-6 sm:p-8 rounded-3xl space-y-6 text-left">
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <div>
                    <h4 className="text-white font-extrabold font-display text-sm">PROVALUATION SCALING PATHWAY</h4>
                    <span className="text-[9px] font-mono text-[#D4AF37]">Asset Capitalization Index (₹ Crores)</span>
                  </div>
                  <TrendingUp className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                </div>

                {/* Handcrafted animated corporate bar chart */}
                <div className="space-y-4 py-4">
                  {[
                    { year: '2025', value: 45, width: '25%', amount: '₹45 Cr' },
                    { year: '2026', value: 120, width: '45%', amount: '₹120 Cr' },
                    { year: '2027', value: 280, width: '65%', amount: '₹280 Cr' },
                    { year: '2028', value: 490, width: '80%', amount: '₹490 Cr' },
                    { year: '2030 (Projected)', value: 750, width: '100%', amount: '₹750 Cr' }
                  ].map((bar, idx) => (
                    <div key={idx} className="space-y-1 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span className="font-mono text-[10px] font-semibold">{bar.year}</span>
                        <span className="text-[#D4AF37] font-bold font-mono">{bar.amount}</span>
                      </div>
                      <div className="w-full h-3 bg-[#071426] rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: bar.width }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F5D061] rounded-full"
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#071426] p-3 rounded-lg text-[9px] font-mono text-slate-400 leading-normal border border-white/5 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>Projections conform with expansion profiles mapped to five hundred registered campuses of Southern India. Past performance is not indicative of final trends.</span>
                </div>
              </div>

            </div>

            {/* Prospectus download system of GNOSIS */}
            <div className="glass-card-premium p-8 py-10 rounded-3xl text-center space-y-6 max-w-4xl mx-auto border-[#D4AF37]/35 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/5 to-transparent pointer-events-none"></div>
              
              <div className="space-y-2 relative z-10 max-w-2xl mx-auto">
                <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase font-bold block">RESTRICTED DISCLOSURE DATA</span>
                <h3 className="text-white text-xl sm:text-2xl font-extrabold font-display leading-tight">
                  Request Private Enterprise Deck & Financial Prospectus
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Qualified brokerage directors, board trustees, and accredited regional investors can initiate a secure transmission containing institutional audits, hardware margins spreadsheets, and legal CIN certification sheets.
                </p>
              </div>

              <div className="pt-2 relative z-10 max-w-xs mx-auto space-y-4">
                <button
                  onClick={triggerPdfDownload}
                  disabled={pdfDownloadPercent !== null}
                  className="w-full bg-gradient-to-r from-[#D4AF37] to-[#F5D061] text-[#0B1F3A] disabled:opacity-50 font-extrabold py-3.5 px-6 rounded-xl text-xs tracking-wider uppercase cursor-pointer transition-all flex items-center justify-center gap-2 font-display hover:scale-102 active:scale-98 shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>{pdfDownloadPercent !== null ? `Securing Data (${pdfDownloadPercent}%)` : 'Lodge Operational Deck Request'}</span>
                </button>

                {pdfDownloadPercent !== null && (
                  <div className="w-full h-1.5 bg-[#071426] rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4AF37]" style={{ width: `${pdfDownloadPercent}%` }}></div>
                  </div>
                )}

                {pdfSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-[#E0F2FE]/10 border border-emerald-400/40 rounded-xl text-emerald-400 text-xs font-mono text-center"
                  >
                    🚀 TRANSMISSION COMPLETE: Check your direct workspace documents terminal or local downloads.
                  </motion.div>
                )}
              </div>
            </div>

            {/* Strategic Investment Inquiry form */}
            <div className="bg-[#0B1F3A]/60 p-8 sm:p-12 border border-[#D4AF37]/30 rounded-3xl max-w-3xl mx-auto text-left space-y-8 relative">
              <div className="space-y-2">
                <h3 className="text-white text-xl sm:text-2xl font-extrabold font-display uppercase tracking-wide">
                  Strategic Investment Inquiry
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Register your capital considerations with the executive managing board. Transmission operates under strict corporate NDA protocols.
                </p>
              </div>

              <form onSubmit={handleInvestorFormSubmit} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[#D4AF37] font-bold block">INVESTOR REPRESENTATIVE</label>
                    <input
                      type="text"
                      placeholder="e.g. Director K. Varadarajulu"
                      value={investorName}
                      onChange={(e) => setInvestorName(e.target.value)}
                      required
                      className="w-full bg-[#071426] text-white p-3 rounded-lg border border-white/5 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-400 block font-bold">FIRM / FAMILY OFFICE ENTITY</label>
                    <input
                      type="text"
                      placeholder="e.g. Vikas Trust Ltd."
                      value={investorFirm}
                      onChange={(e) => setInvestorFirm(e.target.value)}
                      className="w-full bg-[#071426] text-white p-3 rounded-lg border border-white/5 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[#D4AF37] font-bold block">INVESTMENT ALLOCATION BRACKET</label>
                    <select
                      value={allocationBracket}
                      onChange={(e) => setAllocationBracket(e.target.value)}
                      className="w-full bg-[#071426] text-white p-3 rounded-lg border border-white/5 focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                    >
                      <option>₹50 Lakhs - ₹2 Crores</option>
                      <option>₹2 Crores - ₹5 Crores</option>
                      <option>₹5 Crores - ₹15 Crores</option>
                      <option>Over ₹15 Crores Capital</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[#D4AF37] font-bold block">SECURE RESPONSE EMAIL</label>
                    <input
                      type="email"
                      placeholder="e.g. board@vikastrust.com"
                      value={investorEmail}
                      onChange={(e) => setInvestorEmail(e.target.value)}
                      required
                      className="w-full bg-[#071426] text-white p-3 rounded-lg border border-white/5 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#D4AF37] font-bold block">DIRECT ENCRYPTED SECURE TELEPHONE LINE</label>
                  <input
                    type="tel"
                    placeholder="e.g. +91 94915 99523"
                    value={investorPhone}
                    onChange={(e) => setInvestorPhone(e.target.value)}
                    required
                    className="w-full bg-[#071426] text-white p-3 rounded-lg border border-white/5 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block font-bold">PORTFOLIO NOTES / INTEREST TYPE</label>
                  <textarea
                    rows={3}
                    placeholder="Detail specific regional school setup targets or physical lab procurement allocations requested..."
                    value={investmentMessage}
                    onChange={(e) => setInvestmentMessage(e.target.value)}
                    className="w-full bg-[#071426] text-white p-3 rounded-lg border border-white/5 focus:outline-none focus:border-[#D4AF37]/50 font-sans"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#D4AF37] to-[#F5D061] text-[#0B1F3A] font-extrabold py-3 rounded-xl tracking-widest uppercase cursor-pointer transition-all hover:scale-101 active:scale-99 font-display text-xs"
                  >
                    Encrypted Pipeline Transmission
                  </button>
                </div>

                {investorSubmitStatus === 'SECURE_CONNECT_ESTABLISHING' && (
                  <p className="text-[#D4AF37] text-xs font-mono tracking-widest animate-pulse mt-2 text-center">
                    Establishing secure point-to-point connection to corporate mainframe AP sector...
                  </p>
                )}

                {investorSubmitStatus === 'COMPLETE' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 bg-emerald-950/40 border border-emerald-400/40 rounded-xl text-emerald-400 text-xs tracking-wide text-center"
                  >
                    ✔ SYSTEM CONNECTED: Inquiry logged under Security Token #{Math.floor(100000 + Math.random()*900000)} • Governing Board notified.
                  </motion.div>
                )}
              </form>
            </div>

            {/* FAQ section */}
            <div className="space-y-6 pt-10 border-t border-white/5">
              <h3 className="text-white text-2xl font-bold font-display text-left">Frequently Briefed Corporate Inquiries</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {INVESTOR_FAQS.map((faq, i) => (
                  <div key={i} className="bg-[#0B1F3A] border border-[#D4AF37]/20 p-6 rounded-2xl space-y-2 text-left relative">
                    <strong className="text-sm font-bold text-[#D4AF37] block font-mono">Q: {faq.q}</strong>
                    <p className="text-slate-300 text-xs leading-relaxed pl-4 border-l border-slate-700">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= PAGE: SERVICES CATALOGUE ================= */}
        {currentPage === 'services' && (
          <div id="page-services" className="py-20 px-4 max-w-7xl mx-auto space-y-12 animate-fade-in secondary-dark-bg border border-[#D4AF37]/15 rounded-3xl mt-6">
            
            <div className="max-w-2xl text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold block bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-4 py-1.5 rounded-full w-max">
                Corporate Modules
              </span>
              <h1 className="text-3xl md:text-5.5xl font-extrabold text-white font-display mt-2">
                Services & Institutional Solutions
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mt-2">
                Eliminate complex coordination with fragmented software and publishing contractors. GNOSISEDWORKS PRIVATE LIMITED administers educational scaling parameters recursively under a unified service blueprint.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Tab Selector Menu */}
              <div className="lg:col-span-4 bg-[#0B1F3A] border border-white/5 p-4 rounded-3xl space-y-1">
                {SERVICES_DATA.map((serv) => (
                  <button
                    key={serv.id}
                    onClick={() => setSelectedServiceTab(serv.id)}
                    className={`block w-full text-left px-4 py-3.5 text-xs font-bold transition-all flex items-center justify-between rounded-xl cursor-pointer ${
                      selectedServiceTab === serv.id
                        ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5D061] text-[#0B1F3A] shadow-md border border-[#D4AF37]/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-display text-xs">
                      <span className="font-semibold">{serv.title}</span>
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${selectedServiceTab === serv.id ? 'translate-x-1 text-[#0B1F3A]' : 'text-slate-400'}`} />
                  </button>
                ))}
              </div>

              {/* Tab Display Panel Details */}
              <div className="lg:col-span-8 bg-[#0B1F3A] border border-[#D4AF37]/20 rounded-3xl p-6 md:p-8 space-y-6">
                {SERVICES_DATA.map((s) => {
                  if (s.id !== selectedServiceTab) return null;
                  return (
                    <div key={s.id} className="space-y-6 animate-fade-in text-slate-100">
                      
                      <div className="border-b border-white/5 pb-5">
                        <div className="flex items-center gap-4 text-left">
                          <div className="w-12 h-12 bg-[#071426] border border-[#D4AF37]/30 text-[#D4AF37] rounded-xl flex items-center justify-center">
                            <Layers className="w-5 h-5" />
                          </div>
                          <div>
                            <h2 className="text-white text-xl font-bold font-display">{s.title}</h2>
                            <p className="text-slate-300 text-xs sm:text-sm mt-1">{s.description}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                        {/* Features List */}
                        <div className="space-y-3">
                          <h3 className="text-[#D4AF37] font-mono text-xs uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                            <span className="w-1 h-3.5 bg-[#D4AF37]"></span>
                            Key Attributes Included:
                          </h3>
                          <ul className="space-y-2 text-xs text-slate-200 font-mono">
                            {s.features?.map((f, i) => (
                              <li key={i} className="flex items-start gap-2 text-left">
                                <span className="text-[#D4AF37] mt-0.5">✔</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Benefits List */}
                        <div className="space-y-3">
                          <h3 className="text-[#D4AF37] font-mono text-xs uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                            <span className="w-1 h-3.5 bg-[#D4AF37]"></span>
                            Tangible Outlines Offered:
                          </h3>
                          <ul className="space-y-2.5 text-slate-300 text-xs">
                            {s.benefits.map((b, i) => (
                              <li key={i} className="flex items-start gap-2 bg-[#071426]/65 border border-white/5 p-3 rounded-xl shadow-xs text-left">
                                <div className="w-4 h-4 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 mt-0.5">
                                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                                </div>
                                <span className="text-slate-100 font-semibold">{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Consultation Prompt */}
                      <div className="bg-[#071426] p-5 rounded-2xl border border-[#D4AF37]/25 flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
                        <div className="text-xs text-slate-300 space-y-1">
                          <strong className="text-white block font-bold">Deploy {s.title} parameters?</strong>
                          <span className="block text-slate-400">Complete legal compliance, regional delivery charts, and pilot configurations are immediately mappable.</span>
                        </div>
                        <button
                          onClick={() => {
                            setCurrentPage('contact');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B1F3A] font-extrabold py-2.5 px-5 rounded-xl text-xs transition-all shrink-0 cursor-pointer shadow-sm uppercase font-display tracking-widest"
                        >
                          Lodge Service Request
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE: CONTACT ================= */}
        {currentPage === 'contact' && (
          <div id="page-contact" className="py-20 px-4 animate-fade-in max-w-7xl mx-auto">
            <div className="bg-[#0B1F3A] border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-3xl pointer-events-none"></div>
              
              <div className="space-y-4 text-left max-w-xl mb-12 border-b border-white/5 pb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-4 py-1.5 rounded-full inline-block">
                  Corporate headquarters
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display uppercase tracking-wider">
                  Contact Office Desk
                </h1>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Connect securely with Dr. Y. Madhusudhana Reddy or Mrs. S. Radhika Reddy regarding direct corporate school partnerships, publishing contracts, or capital placements.
                </p>
              </div>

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
