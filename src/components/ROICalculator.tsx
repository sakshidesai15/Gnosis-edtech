/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AreaChart, Calculator, CheckSquare, Sparkles, Building, Briefcase, HelpCircle, Lightbulb } from 'lucide-react';

export default function ROICalculator() {
  const [totalStudents, setTotalStudents] = useState(500);
  const [avgMonthlyFee, setAvgMonthlyFee] = useState(2500);
  const [enableERP, setEnableERP] = useState(true);
  const [enableSTEM, setEnableSTEM] = useState(true);
  const [enableSpaceLab, setEnableSpaceLab] = useState(false);

  // Annual core revenue
  const annualRevenue = totalStudents * avgMonthlyFee * 12;

  // Hours saved in administration metrics
  const hoursSavedPerYear = enableERP ? Math.round(totalStudents * 1.5 * 12) : 0;

  // Fee Leakage recovered (typically schools lose 3-5% in uncollected fees, ERP reduces leakage by 3.5%)
  const leakageRecoveryValue = enableERP ? Math.round(annualRevenue * 0.035) : 0;

  // Admission growth boost calculation
  let brandingLeadsBoost = 0;
  if (enableERP) brandingLeadsBoost += 5;
  if (enableSTEM) brandingLeadsBoost += 15;
  if (enableSpaceLab) brandingLeadsBoost += 10;

  const estimatedNewAdmissionsValue = Math.round((annualRevenue * (brandingLeadsBoost / 100)) / 2);

  // Total calculated Annual Enterprise Efficiency Gain
  const totalAnnualGains = leakageRecoveryValue + estimatedNewAdmissionsValue;

  return (
    <div id="cost-roi-calculator-root" className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="bg-slate-950 px-6 py-5 border-b border-slate-800">
        <h3 className="text-white text-base font-bold flex items-center gap-2">
          <Calculator className="w-5 h-5 text-teal-400" />
          <span>Institutional ROI & Growth Projection Tool</span>
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Perform a customized financial assessment and operational analysis of your school transformation package.
        </p>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sliders and Switch Controls */}
        <div className="lg:col-span-5 space-y-6">
          <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold mb-1">1. School Demographics</h4>

          {/* Student slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300">
              <span className="font-bold">Active Student Strength</span>
              <span className="text-white font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-[11px]">
                {totalStudents} students
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="2500"
              step="50"
              value={totalStudents}
              onChange={(e) => setTotalStudents(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>Short intake (100)</span>
              <span>Large campus (2500)</span>
            </div>
          </div>

          {/* Monthly tuition slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300">
              <span className="font-bold">Avg. Monthly Fee (Per Pupil)</span>
              <span className="text-emerald-400 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-[11px]">
                ₹{avgMonthlyFee.toLocaleString('en-IN')} /mo
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="15000"
              step="250"
              value={avgMonthlyFee}
              onChange={(e) => setAvgMonthlyFee(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>Affordable (₹500)</span>
              <span>Premium Tech (₹15,000)</span>
            </div>
          </div>

          <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold pt-4 border-t border-slate-800">
            2. Selected Upgrades
          </h4>

          {/* Toggles Checkbox-list style */}
          <div className="space-y-3">
            {/* ERP Toggle */}
            <div
              onClick={() => setEnableERP(!enableERP)}
              className={`flex items-center justify-between p-3 rounded border cursor-pointer transition-all ${
                enableERP ? 'bg-teal-500/10 border-teal-500/50 text-white' : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <CheckSquare className={`w-4 h-4 ${enableERP ? 'text-teal-400' : 'text-slate-600'}`} />
                <div>
                  <span className="text-xs font-bold block leading-none">School ERP & Smart LMS</span>
                  <span className="text-[10px] text-slate-500 block mt-1">Automated fee ledgers, paperless admin</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">3.5% recovered</span>
            </div>

            {/* Robotics STEM Lab */}
            <div
              onClick={() => setEnableSTEM(!enableSTEM)}
              className={`flex items-center justify-between p-3 rounded border cursor-pointer transition-all ${
                enableSTEM ? 'bg-teal-500/10 border-teal-500/50 text-white' : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <CheckSquare className={`w-4 h-4 ${enableSTEM ? 'text-teal-400' : 'text-slate-600'}`} />
                <div>
                  <span className="text-xs font-bold block leading-none">Robotics & STEM Labs Setup</span>
                  <span className="text-[10px] text-slate-500 block mt-1">Vocational NEP lab, microcontrollers</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold text-teal-400 uppercase">+15% Admissions boost</span>
            </div>

            {/* Space Science Labs */}
            <div
              onClick={() => setEnableSpaceLab(!enableSpaceLab)}
              className={`flex items-center justify-between p-3 rounded border cursor-pointer transition-all ${
                enableSpaceLab ? 'bg-teal-500/10 border-teal-500/50 text-white' : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <CheckSquare className={`w-4 h-4 ${enableSpaceLab ? 'text-teal-400' : 'text-slate-600'}`} />
                <div>
                  <span className="text-xs font-bold block leading-none">Space Science & Telescope Lab</span>
                  <span className="text-[10px] text-slate-500 block mt-1">Telescopes, aerospace models</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold text-teal-400 uppercase">+10% Admissions boost</span>
            </div>
          </div>
        </div>

        {/* Dynamic Financial Outputs Column */}
        <div className="lg:col-span-7 bg-slate-950/60 p-5 rounded-lg border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-5">
              <div>
                <span className="text-[10px] text-cyan-400 font-mono font-bold uppercase tracking-widest block">Projected Gains</span>
                <span className="text-white text-base font-bold">Estimated Institutional Value Upgrade</span>
              </div>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>

            {/* Top Revenue Stat Card */}
            <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-lg mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs text-slate-400 font-mono">ESTIMATED TOTAL SYSTEM GAINS (ANY RECURRING FIRST-YEAR)</span>
                <p className="text-3xl font-extrabold text-teal-400 mt-1 font-mono">
                  ₹{totalAnnualGains.toLocaleString('en-IN')}
                </p>
              </div>
              <span className="bg-teal-500/15 border border-teal-500/30 text-teal-400 text-[10px] font-bold px-2 py-1 rounded font-mono uppercase">
                Estimated High Scale Impact
              </span>
            </div>

            {/* Sub Metrics list */}
            <div className="space-y-4 text-sm">
              <div className="flex items-start justify-between border-b border-slate-900 pb-2">
                <div>
                  <span className="font-bold text-slate-200">Administrative Hours Recovered</span>
                  <p className="text-slate-500 text-xs leading-normal mt-0.5">Automated accounting, grading, timetable coordination.</p>
                </div>
                <span className="text-white font-mono font-bold shrink-0 text-right">
                  {hoursSavedPerYear > 0 ? `${hoursSavedPerYear} Hours /yr` : '0 hr'}
                </span>
              </div>

              <div className="flex items-start justify-between border-b border-slate-900 pb-2">
                <div>
                  <span className="font-bold text-slate-200">Deficit Leakage Recovery (INR equivalent)</span>
                  <p className="text-slate-500 text-xs leading-normal mt-0.5">Reduced late fees, automated parent alert dunning triggers.</p>
                </div>
                <span className="text-emerald-400 font-mono font-bold shrink-0 text-right">
                  ₹{leakageRecoveryValue.toLocaleString('en-IN')} /yr
                </span>
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <span className="font-bold text-slate-200">Reputation-Driven Admissions Upsurge</span>
                  <p className="text-slate-500 text-xs leading-normal mt-0.5">Estimated intake growth due to Robotics & Space Lab branding.</p>
                </div>
                <span className="text-cyan-400 font-mono font-bold shrink-0 text-right">
                  + {brandingLeadsBoost}% (₹{estimatedNewAdmissionsValue.toLocaleString('en-IN')})
                </span>
              </div>
            </div>
          </div>

          {/* Projected Growth Timeline Graph represented via CSS columns */}
          <div className="mt-8 pt-4 border-t border-slate-800">
            <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-4">3-Year Projected Savings Blueprint</h5>
            
            <div className="flex justify-around items-end h-32 pt-4 bg-slate-900/40 rounded border border-slate-900/60 font-mono text-[10px] px-2 text-center text-slate-400">
              {/* Year 1 bar */}
              <div className="flex flex-col items-center gap-1.5 w-1/4">
                <span className="text-teal-400 font-bold">₹{(totalAnnualGains / 100000).toFixed(1)}L</span>
                <div className="bg-teal-500/50 w-8 rounded-t border-t border-teal-400" style={{ height: '35%' }}></div>
                <span>Y1 Savings</span>
              </div>

              {/* Year 2 bar - with compounding admissions boost */}
              <div className="flex flex-col items-center gap-1.5 w-1/4">
                <span className="text-cyan-300 font-bold">₹{((totalAnnualGains * 1.25) / 100000).toFixed(1)}L</span>
                <div className="bg-gradient-to-t from-teal-500 to-cyan-500 w-8 rounded-t border-t border-cyan-400" style={{ height: '55%' }}></div>
                <span>Y2 Gains</span>
              </div>

              {/* Year 3 bar */}
              <div className="flex flex-col items-center gap-1.5 w-1/4">
                <span className="text-indigo-400 font-bold">₹{((totalAnnualGains * 1.6) / 100000).toFixed(1)}L</span>
                <div className="bg-gradient-to-t from-cyan-500 to-indigo-500 w-8 rounded-t border-t border-indigo-400" style={{ height: '80%' }}></div>
                <span>Y3 Yield</span>
              </div>
            </div>

            <div className="bg-slate-900 p-3 rounded-lg flex items-start gap-2 border border-slate-800 mt-4">
              <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[10.5px] text-slate-400 leading-normal">
                <strong>Growth Strategy Tip:</strong> Setting up Robotics & Astronomy labs in tier-2 & tier-3 environments creates powerful physical showcases during school open days and admissions sessions, which greatly aids parent converting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
