/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Users, Award, ShieldAlert, CheckCircle2, TrendingUp, Notebook, Calendar, Landmark, CreditCard, Send, Plus, RefreshCw, Eye } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  grade: string;
  attendance: boolean;
  score: number;
}

interface ERPLog {
  id: string;
  time: string;
  user: string;
  action: string;
  type: 'admin' | 'fee' | 'academic' | 'alert';
}

export default function ERPSimulator() {
  const [role, setRole] = useState<'principal' | 'teacher' | 'parent'>('principal');
  
  // Simulated student list
  const [students, setStudents] = useState<Student[]>([
    { id: 'S1', name: 'Varun Kumar', grade: 'Grade 8-A', attendance: true, score: 88 },
    { id: 'S2', name: 'Anjali Reddy', grade: 'Grade 9-B', attendance: true, score: 94 },
    { id: 'S3', name: 'Rahul Naidu', grade: 'Grade 8-A', attendance: false, score: 76 },
    { id: 'S4', name: 'Priya Sharma', grade: 'Grade 10-A', attendance: true, score: 92 },
    { id: 'S5', name: 'Gowtham S', grade: 'Grade 9-B', attendance: true, score: 81 }
  ]);

  // Simulated metrics
  const [admissionsCount, setAdmissionsCount] = useState(324);
  const [collectedFees, setCollectedFees] = useState(1895000);
  const [pendingFees, setPendingFees] = useState(412000);
  
  // Custom states for interactive actions
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentGrade, setNewStudentGrade] = useState('Grade 8-A');
  const [homeworkMessage, setHomeworkMessage] = useState('');
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Simulated Activity Log
  const [logs, setLogs] = useState<ERPLog[]>([
    { id: 'L1', time: '09:42 AM', user: 'Dr. Y. Madhusudhana Reddy', action: 'Approved budget for Space Lab kits', type: 'admin' },
    { id: 'L2', time: '09:15 AM', user: 'System Bot', action: 'Daily Auto-SMS sent to 12 absent parents', type: 'alert' },
    { id: 'L3', time: '08:30 AM', user: 'Finance Desk', action: 'Collected ₹12,500 Term-1 fee from Roll 42', type: 'fee' },
    { id: 'L4', time: '08:00 AM', user: 'S. Radhika Reddy', action: 'Published Grade 10 Foundation Test scores', type: 'academic' }
  ]);

  const addLog = (user: string, action: string, type: 'admin' | 'fee' | 'academic' | 'alert') => {
    const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    setLogs(prev => [
      { id: Date.now().toString(), time: timeStr, user, action, type },
      ...prev.slice(0, 5)
    ]);
  };

  // Principal Actions
  const handleSimulateAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    
    const newId = 'S' + (students.length + 1);
    const newStud: Student = {
      id: newId,
      name: newStudentName.trim(),
      grade: newStudentGrade,
      attendance: true,
      score: 85
    };

    setStudents(prev => [...prev, newStud]);
    setAdmissionsCount(prev => prev + 1);
    setCollectedFees(prev => prev + 12000); // Standard Term fee
    
    addLog('Admission Dept', `Enrolled student '${newStudentName}' into ${newStudentGrade}`, 'admin');
    triggerNotification(`Successfully enrolled ${newStudentName}!`);
    setNewStudentName('');
  };

  // Teacher Actions
  const toggleAttendance = (id: string) => {
    setStudents(prev =>
      prev.map(stud => {
        if (stud.id === id) {
          const updated = !stud.attendance;
          addLog('Teacher Hub', `Updated attendance for ${stud.name}: ${updated ? 'Present' : 'Absent'}`, 'academic');
          return { ...stud, attendance: updated };
        }
        return stud;
      })
    );
  };

  const handlePostAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!homeworkMessage.trim()) return;
    
    addLog('Academic Desk', `Pushed Assignment: "${homeworkMessage}"`, 'academic');
    triggerNotification('Assignment broadcasted instantly to Parents & Students!');
    setHomeworkMessage('');
  };

  // Parent Actions
  const handlePayFee = () => {
    if (pendingFees <= 0) return;
    const paymentAmount = 15000;
    setPendingFees(prev => Math.max(0, prev - paymentAmount));
    setCollectedFees(prev => prev + paymentAmount);
    addLog('Parent Portal', `Paid Fee ₹${paymentAmount} online verified by Razorpay`, 'fee');
    triggerNotification('✓ Online Payment of ₹15,000 received! Invoice generated.');
  };

  const triggerNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 4000);
  };

  return (
    <div id="erp-interactive-root" className="bg-slate-900 rounded-xl border border-slate-800 shadow-2xl overflow-hidden">
      {/* Simulation Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
            <h3 className="text-sm font-mono text-teal-400 font-bold uppercase tracking-wider">Interactive Live Preview</h3>
          </div>
          <p className="text-white text-base font-bold mt-1">Gnosis Integrated ERP Simulator</p>
        </div>
        
        {/* Role Toggles */}
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg gap-1">
          {(['principal', 'teacher', 'parent'] as const).map(r => (
            <button
              key={r}
              id={`erp-toggle-${r}`}
              onClick={() => setRole(r)}
              className={`px-3 py-1.5 text-xs font-bold rounded capitalize cursor-pointer transition-all ${
                role === r
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {r === 'parent' ? 'Parent Portal' : `${r} View`}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Notification */}
      {showNotification && (
        <div className="bg-teal-500 text-slate-950 px-4 py-2.5 rounded shadow-lg text-sm font-bold flex items-center justify-between mx-6 mt-4 animate-bounce">
          <span>{showNotification}</span>
          <button onClick={() => setShowNotification(null)} className="text-lg font-bold hover:text-white ml-2">&times;</button>
        </div>
      )}

      {/* Internal View Space */}
      <div className="p-6">
        {/* Principal View */}
        {role === 'principal' && (
          <div id="erp-view-principal" className="space-y-6">
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-mono">ADMISSIONS</span>
                  <p className="text-2xl font-bold text-white mt-1 font-mono">{admissionsCount}</p>
                </div>
                <Users className="w-8 h-8 text-cyan-400" />
              </div>
              
              <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-mono">FEE COLLECTION</span>
                  <p className="text-2xl font-bold text-emerald-400 mt-1 font-mono">
                    ₹{(collectedFees / 100000).toFixed(2)}L
                  </p>
                </div>
                <Landmark className="w-8 h-8 text-emerald-400" />
              </div>

              <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-mono">OUTSTANDING DEBENT</span>
                  <p className="text-2xl font-bold text-rose-400 mt-1 font-mono">
                    ₹{(pendingFees / 100000).toFixed(2)}L
                  </p>
                </div>
                <ShieldAlert className="w-8 h-8 text-rose-400" />
              </div>
            </div>

            {/* Quick Chart Mock & Real-time student admission */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Fee Target bar */}
              <div className="bg-slate-950/40 p-5 rounded-lg border border-slate-800/80">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">Annual Target Realization</h4>
                  <span className="text-xs font-mono text-emerald-400">82.1% Realized</span>
                </div>
                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded-full" style={{ width: '82%' }}></div>
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
                  <span>Collected: ₹{collectedFees.toLocaleString('en-IN')}</span>
                  <span>Goal: ₹{(collectedFees + pendingFees).toLocaleString('en-IN')}</span>
                </div>

                <div className="mt-6 border-t border-slate-900 pt-4">
                  <h5 className="text-xs font-bold text-slate-400 mb-3 uppercase font-mono">System Audit Log (Live actions)</h5>
                  <div className="space-y-2.5 max-h-[140px] overflow-y-auto pr-1">
                    {logs.map(log => (
                      <div key={log.id} className="flex justify-between text-xs border-b border-slate-800/40 pb-1.5 font-mono">
                        <div>
                          <span className="text-teal-400 font-bold">[{log.time}]</span>{' '}
                          <span className="text-slate-200">{log.user}:</span>{' '}
                          <span className="text-slate-400">{log.action}</span>
                        </div>
                        <span className={`text-[10px] uppercase font-bold shrink-0 ml-2 ${
                          log.type === 'fee' ? 'text-emerald-400' :
                          log.type === 'alert' ? 'text-rose-400' :
                          log.type === 'academic' ? 'text-amber-300' : 'text-cyan-400'
                        }`}>
                          {log.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Add New Student Mockup Form */}
              <div className="bg-slate-950/40 p-5 rounded-lg border border-slate-800/80">
                <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-4">Simulate Student Enrollment</h4>
                <form onSubmit={handleSimulateAdmission} className="space-y-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Student Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Shruti Reddy"
                      value={newStudentName}
                      onChange={(e) => setNewStudentName(e.target.value)}
                      className="w-full bg-slate-900 text-white rounded border border-slate-800 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Class Section</label>
                    <select
                      value={newStudentGrade}
                      onChange={(e) => setNewStudentGrade(e.target.value)}
                      className="w-full bg-slate-900 text-white rounded border border-slate-800 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-teal-400"
                    >
                      <option value="Grade 8-A">Grade 8-A (Robotics Lab Enrolled)</option>
                      <option value="Grade 9-B">Grade 9-B (Astronomy Lab Enrolled)</option>
                      <option value="Grade 10-A">Grade 10-A (Foundation IIT Enrolled)</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold py-2 rounded text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Click to Process Admission</span>
                  </button>
                  <p className="text-[10px] text-slate-500 text-center leading-normal">
                    *Toggling admission updates budget lists, allocates RFID tracking numbers, and creates a parents dashboard link.
                  </p>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Teacher View */}
        {role === 'teacher' && (
          <div id="erp-view-teacher" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Class Attendance Sheet */}
              <div className="bg-slate-950/50 p-5 rounded-lg border border-slate-800">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold">Class Attendance Manager</h4>
                    <span className="text-slate-400 text-xs mt-0.5 block">Section: Grade 8-A & 9-B</span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">Click avatar to toggle</span>
                </div>

                <div className="space-y-2.5">
                  {students.map(stud => (
                    <div
                      key={stud.id}
                      onClick={() => toggleAttendance(stud.id)}
                      className="flex items-center justify-between p-2.5 bg-slate-900/60 hover:bg-slate-900 rounded border border-slate-800/80 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold leading-none ${
                          stud.attendance ? 'bg-cyan-500/20 text-cyan-400' : 'bg-rose-500/15 text-rose-400'
                        }`}>
                          {stud.name.charAt(0)}
                        </div>
                        <div>
                          <span className="block text-sm font-bold text-white leading-none">{stud.name}</span>
                          <span className="text-[10px] text-slate-500 font-mono block mt-1">{stud.grade} • ID: {stud.id}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {stud.attendance ? (
                          <span className="bg-emerald-500/15 text-emerald-400 text-[10px] font-bold font-mono px-2 py-0.5 rounded border border-emerald-500/30">
                            PRESENT
                          </span>
                        ) : (
                          <span className="bg-rose-500/15 text-rose-400 text-[10px] font-bold font-mono px-2 py-0.5 rounded border border-rose-500/30">
                            ABSENT (Alert sent)
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assignment Dispatch & Scores Panel */}
              <div className="space-y-4">
                <div className="bg-slate-950/50 p-5 rounded-lg border border-slate-800">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-3">Instant Parent Broadcaster</h4>
                  <form onSubmit={handlePostAssignment} className="space-y-3">
                    <textarea
                      placeholder="e.g. Homework: Complete Assembly Experiment #4 on the Robotics STEM board. Video upload due tomorrow at 5 PM."
                      value={homeworkMessage}
                      onChange={(e) => setHomeworkMessage(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-900 text-white rounded border border-slate-800 p-2.5 text-xs outline-none focus:ring-1 focus:ring-teal-500 resize-none"
                      required
                    ></textarea>
                    <button
                      type="submit"
                      className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold py-2 rounded text-xs flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Broadcast to WhatsApp & App Portals</span>
                    </button>
                  </form>
                </div>

                <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Academic Analytics (Mock class)</h5>
                    <span className="text-xs text-amber-300 font-mono">Avg score: 86.2%</span>
                  </div>
                  <div className="space-y-2">
                    {students.map(s => (
                      <div key={s.id} className="flex justify-between items-center text-xs text-slate-400 font-mono">
                        <span>{s.name} ({s.grade})</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-900 h-2 rounded-full overflow-hidden">
                            <div className="bg-teal-400 h-full" style={{ width: `${s.score}%` }}></div>
                          </div>
                          <span>{s.score}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Parent View */}
        {role === 'parent' && (
          <div id="erp-view-parent" className="space-y-6">
            <div className="bg-slate-950/60 p-5 rounded-lg border border-slate-800/80 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-4 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-indigo-500 rounded-full flex items-center justify-center text-xl font-bold text-white">
                    V
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono block">WARD RECORD • CENTURY HIGH SCHOOL</span>
                    <h4 className="text-white text-base font-bold">Varun Kumar Reddivari</h4>
                    <span className="text-teal-400 text-xs font-mono">Roll: #21 • Section Grade 8-A</span>
                  </div>
                </div>
                <div className="text-sm sm:text-right font-mono">
                  <span className="text-slate-400 block text-xs">ATTENDANCE TREND</span>
                  <span className="text-emerald-400 font-bold text-base">94.8% (Satisfactory)</span>
                </div>
              </div>

              {/* Fee Transaction mockup */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div className="space-y-3">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Payment Summary</h5>
                  <div className="bg-slate-900 p-3.5 rounded border border-slate-800">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Term-1 Tuition Fee:</span>
                      <span className="text-white font-mono">₹15,000</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                      <span>Robotics Lab Levy:</span>
                      <span className="text-white font-mono">₹2,500</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400 mt-2 border-t border-slate-800 pt-2 font-bold">
                      <span className="text-slate-300">Pending Payable:</span>
                      <span className={`${pendingFees > 0 ? 'text-rose-400' : 'text-emerald-400'} font-mono`}>
                        ₹{pendingFees > 0 ? '15,000' : '0.00'}
                      </span>
                    </div>
                  </div>

                  {pendingFees > 0 ? (
                    <button
                      id="parent-payment-trigger"
                      onClick={handlePayFee}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold py-2.5 rounded text-xs flex items-center justify-center gap-1.5 transition-all shadow cursor-pointer active:scale-95"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Simulate Online UPI / Card Payment</span>
                    </button>
                  ) : (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-3 py-2 rounded text-center">
                      ✔ All fees for the present term are completely cleared. Thank you!
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Active Academic Progress</h5>
                  <div className="space-y-3 text-xs bg-slate-900 p-4 rounded border border-slate-800">
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Foundation STEM Performance</span>
                        <span className="text-white font-mono">A1 (92%)</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                        <div className="bg-cyan-400 h-full" style={{ width: '92%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Space Science Exploration score</span>
                        <span className="text-white font-mono font-bold">A2 (84%)</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                        <div className="bg-teal-400 h-full" style={{ width: '84%' }}></div>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-2.5 rounded font-mono border border-slate-800/60 mt-1">
                      <span className="text-[10px] text-teal-400 block font-bold">Latest homework feedback:</span>
                      <p className="text-[10px] text-slate-400 leading-normal mt-0.5">
                        "Varun assembled the planetary alignment circuit perfectly in today's astrophysics module. Commendable curiosity shown!"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
