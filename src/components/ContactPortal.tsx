/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { InquiryFormInput, InquiryRecord } from '../types';
import { Send, MapPin, PhoneCall, Mail, Clock, MessageSquare, Trash, Check, Calendar, Plus, Info } from 'lucide-react';

export default function ContactPortal() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [formInput, setFormInput] = useState<InquiryFormInput>({
    name: '',
    email: '',
    phone: '',
    schoolName: '',
    city: '',
    message: '',
    interestType: 'general',
    experienceYears: ''
  });

  const [formStatus, setFormStatus] = useState<string | null>(null);

  // Slot Scheduler states
  const [schedulerDate, setSchedulerDate] = useState('2026-06-03');
  const [schedulerTime, setSchedulerTime] = useState('11:00 AM');
  const [schedulerOfficer, setSchedulerOfficer] = useState('Dr. Y. Madhusudhana Reddy');
  const [scheduledBookings, setScheduledBookings] = useState<{ id: string; date: string; time: string; officer: string; link: string }[]>([]);
  const [schedulerStatus, setSchedulerStatus] = useState<string | null>(null);

  // Initialize data from LocalStorage on mount
  useEffect(() => {
    const savedInq = localStorage.getItem('gnosis_inquiries');
    if (savedInq) {
      try {
        setInquiries(JSON.parse(savedInq));
      } catch (e) {
        console.error(e);
      }
    }

    const savedBookings = localStorage.getItem('gnosis_bookings');
    if (savedBookings) {
      try {
        setScheduledBookings(JSON.parse(savedBookings));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save to local storage helpers
  const saveInquiries = (data: InquiryRecord[]) => {
    setInquiries(data);
    localStorage.setItem('gnosis_inquiries', JSON.stringify(data));
  };

  const saveBookings = (data: { id: string; date: string; time: string; officer: string; link: string }[]) => {
    setScheduledBookings(data);
    localStorage.setItem('gnosis_bookings', JSON.stringify(data));
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formInput.name || !formInput.email || !formInput.phone) {
      setFormStatus('Please complete all required fields.');
      return;
    }

    const newRecord: InquiryRecord = {
      ...formInput,
      id: 'INF-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }),
      status: 'Received'
    };

    const updated = [newRecord, ...inquiries];
    saveInquiries(updated);

    const isVeteran = formInput.experienceYears === '25+';
    const statusMsg = isVeteran 
      ? '🏆 VIP Direct Routing Activated: Because of your distinguished 25+ years of leadership background, your consultation request is placed in our fast-track queue. Founder & CEO Dr. Y. Madhusudhana Reddy will personally initiate contact with you within 30 minutes.'
      : '✔ Inquiry submitted successfully! Our regional manager will call you within 2 hours.';

    setFormStatus(statusMsg);
    setFormInput({
      name: '',
      email: '',
      phone: '',
      schoolName: '',
      city: '',
      message: '',
      interestType: 'general',
      experienceYears: ''
    });

    setTimeout(() => {
      setFormStatus(null);
    }, 10000); // Give them longer to read the VIP priority text
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(item => item.id !== id);
    saveInquiries(updated);
  };

  const handleBookSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking = {
      id: 'MEET-' + Math.floor(10000 + Math.random() * 90000),
      date: schedulerDate,
      time: schedulerTime,
      officer: schedulerOfficer,
      link: `https://meet.google.com/gno-edw-${Math.random().toString(36).substring(2, 5)}-${Math.random().toString(36).substring(2, 5)}`
    };

    const updated = [newBooking, ...scheduledBookings];
    saveBookings(updated);

    setSchedulerStatus('✔ Video consultation scheduled successfully! Google Meet code created.');
    setTimeout(() => {
      setSchedulerStatus(null);
    }, 6000);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = scheduledBookings.filter(b => b.id !== id);
    saveBookings(updated);
  };

  return (
    <div id="contact-portal-layout" className="space-y-12">
      {/* Contact Grid layout info & form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact info column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
            <h3 className="text-white text-lg font-bold tracking-wider">Registered Office Info</h3>
            <p className="text-sm text-slate-400">
              Gnosis Edworks Pvt. Ltd. is physically located in Ashok Nagar, Anantapur, Andhra Pradesh. We offer continuous consultations for private school leaders, entrepreneurs, and trusts.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3 text-sm">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-200">Main HQ Location</strong>
                  <span className="text-slate-400">
                    Flat No. 103, Kala Arcade,<br />
                    Ashok Nagar, Anantapur,<br />
                    Andhra Pradesh – 515001, India
                  </span>
                </div>
              </div>

              <div className="flex gap-3 text-sm border-t border-slate-800 pt-3">
                <PhoneCall className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-200">Director Desk & Hotline</strong>
                  <span className="text-slate-400">+91 94915 99523</span>
                </div>
              </div>

              <div className="flex gap-3 text-sm border-t border-slate-800 pt-3">
                <Mail className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-200">Primary Email Queries</strong>
                  <span className="text-slate-400">gnosisedtech@gmail.com</span>
                </div>
              </div>

              <div className="flex gap-3 text-sm border-t border-slate-800 pt-3">
                <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-200">Working Office Hours</strong>
                  <span className="text-slate-400">Monday – Saturday: 09:00 AM – 06:00 PM (IST)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive virtual consult scheduler */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
            <h3 className="text-white text-base font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <span>Register Smart Video Consult</span>
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Book a free private 15-minute video-evaluation slot to plan Robotics lab curricula or discuss School Franchise.
            </p>

            {schedulerStatus && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs p-3 rounded">
                {schedulerStatus}
              </div>
            )}

            <form onSubmit={handleBookSlot} className="space-y-3.5">
              <div>
                <label className="block text-xs text-slate-400 mb-1 font-mono">1. CHOOSE CALENDAR DATE</label>
                <input
                  type="date"
                  value={schedulerDate}
                  onChange={(e) => setSchedulerDate(e.target.value)}
                  className="w-full bg-slate-950 text-white rounded border border-slate-800 px-3 py-2 text-xs outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-slate-400 mb-1 font-mono">2. TIME (IST)</label>
                  <select
                    value={schedulerTime}
                    onChange={(e) => setSchedulerTime(e.target.value)}
                    className="w-full bg-slate-950 text-white rounded border border-slate-800 px-2 py-2 text-xs outline-none"
                  >
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-mono">3. COUNSELOR</label>
                  <select
                    value={schedulerOfficer}
                    onChange={(e) => setSchedulerOfficer(e.target.value)}
                    className="w-full bg-slate-950 text-white rounded border border-slate-800 px-2 py-2 text-xs outline-none"
                  >
                    <option value="Dr. Y. Madhusudhana Reddy">Dr. Y. M. Reddy</option>
                    <option value="S. Radhika Reddy (Academics)">Mrs. S. Radhika</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold py-2 rounded text-xs flex items-center justify-center gap-1 hover:opacity-90 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-slate-950" />
                <span>Secure Google Meet Slot</span>
              </button>
            </form>
          </div>
        </div>

        {/* Inquiry Submission Form */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-6">
          <div>
            <h3 className="text-white text-lg font-bold tracking-wider">Institution Partnership Inquiry</h3>
            <p className="text-xs text-slate-400 mt-1">
              Are you ready to modernize your educational standards? Fill out this institutional profile and our state counselor will contact you.
            </p>
          </div>

          {formStatus && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs p-4 rounded font-bold leading-normal">
              {formStatus}
            </div>
          )}

          <form onSubmit={handleSubmitInquiry} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Your Name *</label>
              <input
                type="text"
                placeholder="e.g. Dr. Varadarajulu"
                value={formInput.name}
                onChange={(e) => setFormInput({ ...formInput, name: e.target.value })}
                required
                className="w-full bg-slate-950 text-white placeholder-slate-600 rounded border border-slate-800 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Mobile Contact Phone *</label>
              <input
                type="tel"
                placeholder="e.g. +91 94915 99523"
                value={formInput.phone}
                onChange={(e) => setFormInput({ ...formInput, phone: e.target.value })}
                required
                className="w-full bg-slate-950 text-white placeholder-slate-600 rounded border border-slate-800 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Official Email Address *</label>
              <input
                type="email"
                placeholder="e.g. contact@myschool.com"
                value={formInput.email}
                onChange={(e) => setFormInput({ ...formInput, email: e.target.value })}
                required
                className="w-full bg-slate-950 text-white placeholder-slate-600 rounded border border-slate-800 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Affiliated School Name</label>
              <input
                type="text"
                placeholder="e.g. Little Flower Academy"
                value={formInput.schoolName}
                onChange={(e) => setFormInput({ ...formInput, schoolName: e.target.value })}
                className="w-full bg-slate-950 text-white placeholder-slate-600 rounded border border-slate-800 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">City & District *</label>
              <input
                type="text"
                placeholder="e.g. Anantapur, AP"
                value={formInput.city}
                onChange={(e) => setFormInput({ ...formInput, city: e.target.value })}
                required
                className="w-full bg-slate-950 text-white placeholder-slate-600 rounded border border-slate-800 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Area of Core Interest *</label>
              <select
                value={formInput.interestType}
                onChange={(e) => setFormInput({ ...formInput, interestType: e.target.value as any })}
                className="w-full bg-slate-950 text-white rounded border border-slate-800 px-3 py-2 text-xs outline-none focus:border-teal-500"
              >
                <option value="general">Select Primary Requirement...</option>
                <option value="erp">Integrated School ERP & LMS Solutions</option>
                <option value="stem">Custom Robotics & STEM Laboratory Setup</option>
                <option value="space">Space Science & Astronomy Lab Equipment</option>
                <option value="franchise">School Brand Franchise Partnership</option>
                <option value="consulting">Academic Consulting & Affiliation Support</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Director Desk Consultation Level</label>
              <select
                value={formInput.experienceYears}
                onChange={(e) => setFormInput({ ...formInput, experienceYears: e.target.value })}
                className="w-full bg-slate-950 text-white rounded border border-slate-800 px-3 py-2 text-xs outline-none focus:border-teal-500"
              >
                <option value="">Select Professional Experience...</option>
                <option value="1-5">Academic Admin or Educator (1-5 Years)</option>
                <option value="5-15">Senior Principal / Supervisor (5-15 Years)</option>
                <option value="15-25">Institutional Board Trustee (15-25 Years)</option>
                <option value="25+">Elite Veteran Leader / Founder (25+ Years Experience) 🗲 Direct MD Access</option>
              </select>
            </div>

            {formInput.experienceYears === '25+' && (
              <div className="md:col-span-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] p-3 rounded-xl flex items-center gap-3 text-xs animate-fade-in">
                <Info className="w-5 h-5 shrink-0" />
                <span>
                  <strong>🏆 Distinguished 25+ Years Leadership Route Activated:</strong> Your request has been assigned high-priority sovereign-level escalation. Dr. Y. Madhusudhana Reddy (MD & Founder) will personally preside over this advisory session.
                </span>
              </div>
            )}

            <div className="md:col-span-2">
              <label className="block text-xs text-slate-400 mb-1">Outline Specific Requirements</label>
              <textarea
                placeholder="Please specify student intake numbers, board accreditation (CBSE/ICSE/State), or customized budget outlines..."
                value={formInput.message}
                onChange={(e) => setFormInput({ ...formInput, message: e.target.value })}
                rows={3}
                className="w-full bg-slate-950 text-white placeholder-slate-600 rounded border border-slate-800 p-2.5 text-xs outline-none resize-none focus:border-teal-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="md:col-span-2 bg-gradient-to-r from-teal-500 to-cyan-400 hover:from-teal-600 hover:to-cyan-500 text-slate-950 font-extrabold py-3 rounded text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-slate-950" />
              <span>Execute Partnership Inquiry Request</span>
            </button>
          </form>
        </div>
      </div>

      {/* Inquiry and Booking Tracker Center */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-800/60">
        {/* Inquiry records */}
        <div className="space-y-4">
          <h4 className="text-white text-base font-bold flex items-center gap-2 font-mono">
            <MessageSquare className="w-5 h-5 text-teal-400" />
            <span>Active Partnership Inquiries ({inquiries.length})</span>
          </h4>
          
          {inquiries.length > 0 ? (
            <div className="space-y-3">
              {inquiries.map(item => (
                <div key={item.id} className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex justify-between items-start">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-sm bg-slate-950 px-2 py-0.5 rounded border border-slate-800 font-mono text-xs">
                        {item.id}
                      </span>
                      <span className="text-slate-400 text-xs font-bold capitalize">
                        {item.interestType === 'general' ? 'General Consultation' : `${item.interestType} inquiry`}
                      </span>
                    </div>
                    <span className="block text-xs text-slate-200">
                      School: {item.schoolName || 'Not stated'} ({item.city})
                    </span>
                    <span className="block text-[10px] text-slate-500 font-mono">Submitted: {item.date}</span>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                      ● {item.status}
                    </span>
                    <button
                      onClick={() => handleDeleteInquiry(item.id)}
                      className="text-[10px] text-slate-500 hover:text-rose-400 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash className="w-3 h-3" />
                      <span>Retract</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-950/30 p-8 rounded-lg border border-slate-800/40 text-center text-slate-500 text-xs">
              <Info className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <span>None active. Submitted inquiries are securely cataloged here for follow-up verification.</span>
            </div>
          )}
        </div>

        {/* Video Bookings */}
        <div className="space-y-4">
          <h4 className="text-white text-base font-bold flex items-center gap-2 font-mono">
            <Clock className="w-5 h-5 text-cyan-400" />
            <span>Scheduled Meet Bookings ({scheduledBookings.length})</span>
          </h4>

          {scheduledBookings.length > 0 ? (
            <div className="space-y-3">
              {scheduledBookings.map(b => (
                <div key={b.id} className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex justify-between items-start">
                  <div className="space-y-1.5">
                    <span className="text-xs text-slate-400 font-mono block">REF: {b.id}</span>
                    <strong className="text-white text-sm block">15-Min Briefing Consult</strong>
                    <span className="block text-xs text-slate-300">
                      Host: {b.officer}
                    </span>
                    <span className="block text-[10.5px] text-cyan-300 font-mono">
                      🗓 Date: {b.date} • {b.time} (IST)
                    </span>
                  </div>

                  <div className="flex flex-col items-end gap-2.5 shrink-0">
                    <a
                      href={b.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 text-[10px] font-bold px-2 py-1 rounded inline-block transition-colors"
                    >
                      Launch Meet Link
                    </a>
                    <button
                      onClick={() => handleDeleteBooking(b.id)}
                      className="text-[10px] text-slate-500 hover:text-rose-400 flex items-center gap-1 transition-colors"
                    >
                      <Trash className="w-3 h-3" />
                      <span>Cancel Meeting</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-950/30 p-8 rounded-lg border border-slate-800/40 text-center text-slate-500 text-xs">
              <Info className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <span>No active bookings. Submit schedule format above to generate secure video consults.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
