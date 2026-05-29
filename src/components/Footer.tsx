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
    { label: 'About Us', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Products', page: 'products' },
  ];

  const linksGroup2: { label: string; page: PageId }[] = [
    { label: 'Franchise', page: 'franchise' },
    { label: 'Investors', page: 'investors' },
    { label: 'Blog', page: 'blog' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <footer id="main-corporate-footer" className="bg-slate-950 border-t border-slate-900 text-slate-300">
      {/* Upper Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold text-white tracking-widest uppercase">Stay Informed on School Innovation</h3>
            <p className="text-slate-400 mt-2 text-sm max-w-lg">
              Subscribe to Gnosis Educational Insights for the latest updates on NEP guidelines, Robotics lab curricula, and School ERP efficiency strategies.
            </p>
          </div>
          <div>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md md:ml-auto">
              <input
                type="email"
                placeholder="Enter school or principal email..."
                value={emailSub}
                onChange={(e) => setEmailSub(e.target.value)}
                required
                className="bg-slate-900 text-white placeholder-slate-500 rounded px-4 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-teal-500 border border-slate-800"
              />
              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-4 py-2 rounded text-sm shrink-0 flex items-center gap-1 cursor-pointer transition-colors"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-950" />
                    <span>Sent</span>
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
              <p className="text-emerald-400 text-xs mt-2 md:text-right">
                ✓ Thank you. Your registration has been processed successfully.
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
              <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-teal-500 rounded-md flex items-center justify-center">
                <Landmark className="w-4 h-4 text-slate-950" />
              </div>
              <span className="font-bold text-white tracking-wider">GNOSIS EDWORKS</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering schools, inspiring students, and transforming standard education models across Tier-2 and Tier-3 emerging communities with custom-tailored tech solutions.
            </p>
          </div>

          {/* Quick Links Group A */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold mb-4">Core Directory</h4>
            <ul className="space-y-2.5 text-sm">
              {linksGroup1.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      setCurrentPage(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer text-slate-400 hover:translate-x-1 duration-150 inline-block transform"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Group B */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold mb-4">Affiliation Paths</h4>
            <ul className="space-y-2.5 text-sm">
              {linksGroup2.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      setCurrentPage(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer text-slate-400 hover:translate-x-1 duration-150 inline-block transform"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered Office */}
          <div className="space-y-3.5 text-sm">
            <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold">Registered Office</h4>
            <div className="flex items-start gap-2.5 mt-4 text-slate-400">
              <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                Flat No. 103, Kala Arcade,<br />
                Ashok Nagar, Anantapur,<br />
                Andhra Pradesh – 515001
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-400">
              <PhoneCall className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>+91 94915 99523</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-400 break-all">
              <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>gnosisedtech@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Footer Strip */}
      <div className="bg-slate-950 border-t border-slate-900 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Gnosis Edworks Pvt. Ltd. All rights reserved. 
            <span className="hidden sm:inline"> • CIN: U85100AP2026PTC239840 • Corporate Identity Code.</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="hover:text-slate-400 transition-colors">Privacy Policy</span>
            <span>|</span>
            <span className="hover:text-slate-400 transition-colors">Terms of Service</span>
            <button
              onClick={scrollToTop}
              className="ml-2 bg-slate-900 border border-slate-800 p-2 rounded hover:text-white hover:bg-slate-800 transition-colors cursor-pointer flex items-center gap-1"
              id="scroll-top-footer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
