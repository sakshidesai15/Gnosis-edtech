/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId } from '../types';
import { Landmark, ArrowUp, Send, CheckCircle2, MapPin, Mail, PhoneCall } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [emailSub, setEmailSub] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub.trim()) {
      setSubscribed(true);
      setEmailSub('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linksGroup1: { label: string; page: PageId }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About / Promoter Desk', page: 'about' },
    { label: 'Education Ecosystem', page: 'products' },
  ];

  const linksGroup2: { label: string; page: PageId }[] = [
    { label: 'Investor Desk', page: 'investors' },
    { label: 'Services & Solutions', page: 'services' },
    { label: 'Contact Office', page: 'contact' },
  ];

  return (
    <footer id="main-corporate-footer" className="bg-[#0B1F3A] border-t-2 border-[#D4AF37] text-[#F5F7FA] font-display">
      {/* Upper Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-[#D4AF37]/20 bg-[#071426]/50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold text-white tracking-widest uppercase font-display flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#D4AF37] block"></span>
              Join the National Education Pipeline
            </h3>
            <p className="text-slate-300 mt-2 text-sm max-w-lg">
              Subscribe to official investor announcements, infrastructure prospectuses, and regional academic setup tenders directly from GNOSISEDWORKS PRIVATE LIMITED.
            </p>
          </div>
          <div>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md md:ml-auto">
              <input
                type="email"
                placeholder="Enter investor or institute email..."
                value={emailSub}
                onChange={(e) => setEmailSub(e.target.value)}
                required
                className="bg-[#0B1F3A] text-white placeholder-slate-500 rounded px-4 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-[#D4AF37] border border-[#D4AF37]/35"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-[#D4AF37] to-[#F5D061] text-[#0B1F3A] font-bold px-4 py-2 rounded text-sm shrink-0 flex items-center gap-1 cursor-pointer transition-colors"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-950" />
                    <span>Registered</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Subscribe</span>
                  </>
                )}
              </button>
            </form>
            {subscribed && (
              <p className="text-[#D4AF37] text-xs mt-2 md:text-right">
                ✓ Thank you. Your information has been registered on the national database.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#D4AF37] rounded-md flex items-center justify-center">
                <Landmark className="w-4 h-4 text-[#0B1F3A]" />
              </div>
              <span className="font-bold text-white tracking-wider font-display">GNOSISEDWORKS</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              <strong>“Building the Future of Education Infrastructure”</strong><br /><br />
              GNOSISEDWORKS PRIVATE LIMITED is a futuristic Indian education infrastructure and investment company focused on building and empowering the complete education ecosystem across India through school establishment, enterprise ERP solutions, academic publishing, consulting, computer robotics lab deployment, and strategic ecosystem investment opportunities.
            </p>
          </div>

          {/* Quick Links Group A */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold mb-4">Core Directory</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {linksGroup1.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      setCurrentPage(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer text-slate-300 hover:translate-x-1 duration-150 inline-block transform"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Group B */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold mb-4">Investor Relations</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {linksGroup2.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      setCurrentPage(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer text-slate-300 hover:translate-x-1 duration-150 inline-block transform"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered Office */}
          <div className="space-y-3.5 text-xs text-slate-350">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold">Registered Corporate Office</h4>
            <div className="flex items-start gap-2.5 mt-4 text-slate-300">
              <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                Flat No. 103, Kala Arcade,<br />
                Ashok Nagar, Anantapur,<br />
                Andhra Pradesh – 515001
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <PhoneCall className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>+91 94915 99523</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300 break-all">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>gnosisedtech@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Footer Strip */}
      <div className="bg-[#071426] border-t border-[#D4AF37]/20 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} GNOSISEDWORKS PRIVATE LIMITED. Licensed & Certified under Corporate Affairs in India.
            <span className="hidden sm:inline"> • CIN: U85100AP2026PTC239840 • National Infrastructure Board.</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="hover:text-white transition-colors">Corporate Governance</span>
            <span>|</span>
            <span className="hover:text-white transition-colors">Compliance Filings</span>
            <button
              onClick={scrollToTop}
              className="ml-2 bg-[#0B1F3A] border border-[#D4AF37]/35 p-2 rounded hover:text-white hover:bg-[#D4AF37] hover:text-[#0B1F3A] transition-all cursor-pointer flex items-center gap-1"
              id="scroll-top-footer"
            >
              <span>Scroll to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
