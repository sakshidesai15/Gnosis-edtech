/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Cpu, Eye, Lightbulb, Thermometer, Radio, Check, Hammer, Play, RefreshCw, Terminal, Activity } from 'lucide-react';

interface BlueprintProject {
  id: string;
  name: string;
  desc: string;
  sensor: string;
  controller: string;
  actuator: string;
}

export default function STEMSandbox() {
  const [selectedSensor, setSelectedSensor] = useState('LDR Light Sensor');
  const [selectedController, setSelectedController] = useState('Gnosis Node-328');
  const [selectedActuator, setSelectedActuator] = useState('Neopixel LED Row');
  const [isSimulating, setIsSimulating] = useState(false);
  const [sliderVal, setSliderVal] = useState(30); // Adaptive environmental factor
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [builtProjectTitle, setBuiltProjectTitle] = useState('Default Automation Setup');

  const presetTemplates: BlueprintProject[] = [
    {
      id: 'p1',
      name: 'Smart School Night Lighting',
      desc: 'Energy saving classroom and corridor lighting that turns on automatically when solar ambient drops.',
      sensor: 'LDR Light Sensor',
      controller: 'Gnosis Node-328',
      actuator: 'Neopixel LED Row'
    },
    {
      id: 'p2',
      name: 'Smart Environmental Climate Hub',
      desc: 'Detects school server room or lab overheating with instant buzzer alarms and live telemetry reporting.',
      sensor: 'LM35 Temp Probe',
      controller: 'IoT ESP-WiFi Node',
      actuator: 'Piezo Alarm Buzzer'
    },
    {
      id: 'p3',
      name: 'Automated Sanctuary Gate / Hands-Free Door',
      desc: 'Detects approaching students and uses a geared servo motor to automatically open sanitation panels or entry gates.',
      sensor: 'Ultrasonic Proximity Range',
      controller: 'Gnosis Node-328',
      actuator: 'DC Gear Servo Motor'
    }
  ];

  const applyTemplate = (proj: BlueprintProject) => {
    setSelectedSensor(proj.sensor);
    setSelectedController(proj.controller);
    setSelectedActuator(proj.actuator);
    setIsSimulating(false);
    setSliderVal(30);
    setConsoleLogs([
      `✔ Loaded layout pre-configuration: "${proj.name}"`,
      `🔧 Wired ${proj.sensor} analog interface to Pin A0.`,
      `🔧 Connected ${proj.actuator} to Output PIN D9.`,
      `💡 Tap "Power up & Compile Circuit" to execute logic loop.`
    ]);
    setBuiltProjectTitle(proj.name);
  };

  useEffect(() => {
    // Initial standard console fill
    setConsoleLogs([
      '⚡ Gnosis STEM Board Sandbox booted successfully.',
      '📡 Safe Power: USB 5V connected. Gnd aligned.',
      'ℹ Click on pre-made projects below, or custom-mix chips on the left, then trigger Compilation!',
    ]);
  }, []);

  const runCompilation = () => {
    setIsSimulating(true);
    const newLogs = [
      '⌛ Initializing compiler workspace on port COM3...',
      '🛠 Building assembly files containing standard headers: <GnosisRobot.h>',
      '✔ Pre-compilation successful. No buffer overflows.',
      '📡 Flashing firmware code block (4,812 bytes / 32KB RAM used)...',
      '🟢 Microcontroller successfully booted - Entering continuous loop( ) =>',
    ];
    setConsoleLogs(newLogs);
  };

  // Append new console logs based on interactive slider revisions during active simulation
  useEffect(() => {
    if (!isSimulating) return;

    let dynamicState = '';
    let reading = '';

    if (selectedSensor === 'LDR Light Sensor') {
      reading = `Ambient light reads: ${sliderVal}%`;
      if (sliderVal < 40) {
        dynamicState = `🚨 Light Threshold crossed! Activated ${selectedActuator}. PWM DutyCycle=255. LCD displays [Corridor lights: ON]`;
      } else {
        dynamicState = `✔ Ambient clear. Turned off ${selectedActuator}. PWM DutyCycle=0. LCD displays [Corridor lights: OFF]`;
      }
    } else if (selectedSensor === 'LM35 Temp Probe') {
      const temperature = Math.round(sliderVal * 0.9 + 15);
      reading = `Sensor raw thermal analog reads: ${temperature}°C`;
      if (temperature > 55) {
        dynamicState = `🚨 OVERHEAT DETECTED (${temperature}°C)! Activated ${selectedActuator} immediately! Broadcaster push dispatched over WiFi.`;
      } else {
        dynamicState = `✔ Temperature normal at (${temperature}°C). Standby state. ${selectedActuator} remains quiet.`;
      }
    } else {
      const dist = Math.round(sliderVal * 1.5 + 2);
      reading = `Proximity ultrasound reflection time calculated distance: ${dist}cm`;
      if (dist < 20) {
        dynamicState = `🚨 Entity proximity detected at ${dist}cm. Engaged ${selectedActuator} to 90° (Opening gate). Active for 4 seconds.`;
      } else {
        dynamicState = `✔ Path clear (Distance: ${dist}cm). Resetted ${selectedActuator} to 0° (Closed state).`;
      }
    }

    setConsoleLogs(prev => [
      `[SIM] ${reading}`,
      `[LOG] ${dynamicState}`,
      ...prev.slice(0, 4)
    ]);
  }, [sliderVal, isSimulating, selectedSensor, selectedActuator]);

  const resetSandbox = () => {
    setIsSimulating(false);
    setSelectedSensor('LDR Light Sensor');
    setSelectedController('Gnosis Node-328');
    setSelectedActuator('Neopixel LED Row');
    setSliderVal(30);
    setBuiltProjectTitle('Default Automation Setup');
    setConsoleLogs([
      '⚡ Sandbox refreshed.',
      '📡 Wire configuration set back to defaults.',
      '💡 Select customized pins to rebuild.'
    ]);
  };

  return (
    <div id="stem-sandbox-panel" className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-white text-base font-bold flex items-center gap-2">
            <Cpu className="w-5 h-5 text-teal-400" />
            <span>Interactive Robotics Lab & STEM Sandbox</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Build and test digital logic modules utilizing Gnosis standard training kit blocks right inside the browser.
          </p>
        </div>
        <button
          onClick={resetSandbox}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded text-xs flex items-center gap-1 cursor-pointer transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Workspace</span>
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Block Selector */}
        <div className="lg:col-span-4 space-y-5">
          <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 font-bold mb-2">Module Assembly Tool</h4>

          <div className="space-y-4">
            {/* Sensor Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5 font-mono">1. ANALOG SENSOR INPUT</label>
              <div className="grid grid-cols-1 gap-2">
                {['LDR Light Sensor', 'LM35 Temp Probe', 'Ultrasonic Proximity Range'].map(s => (
                  <button
                    key={s}
                    disabled={isSimulating}
                    onClick={() => {
                      setSelectedSensor(s);
                      setBuiltProjectTitle('Custom Layout');
                    }}
                    className={`text-left px-3 py-2 text-xs rounded border transition-all cursor-pointer ${
                      selectedSensor === s
                        ? 'bg-teal-500/10 border-teal-500 text-white font-bold'
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 disabled:opacity-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {s.includes('Light') ? <Lightbulb className="w-4 h-4 text-amber-400" /> :
                       s.includes('Temp') ? <Thermometer className="w-4 h-4 text-rose-400" /> :
                       <Radio className="w-4 h-4 text-cyan-400" />}
                      {s}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Controller Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5 font-mono">2. CENTRAL MICROCONTROLLER</label>
              <div className="grid grid-cols-2 gap-2">
                {['Gnosis Node-328', 'IoT ESP-WiFi Node'].map(c => (
                  <button
                    key={c}
                    disabled={isSimulating}
                    onClick={() => {
                      setSelectedController(c);
                      setBuiltProjectTitle('Custom Layout');
                    }}
                    className={`text-center px-2 py-2 text-xs rounded border transition-all cursor-pointer ${
                      selectedController === c
                        ? 'bg-cyan-500/15 border-cyan-500 text-white font-bold'
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-500 hover:text-slate-300 disabled:opacity-50'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Actuator Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5 font-mono">3. ACTUATOR OUTPUT</label>
              <div className="grid grid-cols-1 gap-2">
                {['Neopixel LED Row', 'Piezo Alarm Buzzer', 'DC Gear Servo Motor'].map(a => (
                  <button
                    key={a}
                    disabled={isSimulating}
                    onClick={() => {
                      setSelectedActuator(a);
                      setBuiltProjectTitle('Custom Layout');
                    }}
                    className={`text-left px-3 py-2 text-xs rounded border transition-all cursor-pointer ${
                      selectedActuator === a
                        ? 'bg-indigo-500/15 border-indigo-500 text-white font-bold'
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 disabled:opacity-50'
                    }`}
                  >
                    <span>⚡ {a}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Workbench Workspace */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
          <div className="bg-slate-950/60 p-5 rounded-lg border border-slate-800 relative flex-1 flex flex-col justify-between">
            {/* Project Banner Title */}
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] text-teal-400 font-mono font-bold tracking-widest uppercase block">Selected Module Wireframe</span>
                <span className="text-white text-base font-bold">{builtProjectTitle}</span>
              </div>
              <div className="flex bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-xs items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
                <span className="text-slate-400 font-mono text-[10px] uppercase font-bold">
                  {isSimulating ? 'Simulating Active' : 'Standby Mode'}
                </span>
              </div>
            </div>

            {/* Graphical Wiring Diagram */}
            <div className="my-8 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
              {/* Sensor Box */}
              <div className="bg-slate-900 px-4 py-3 rounded-lg border border-teal-500/40 w-full sm:w-40 text-center shadow-lg transform transition-transform duration-300 hover:scale-105">
                <span className="block text-[9px] font-mono text-teal-400 font-bold uppercase">INPUT MODULE</span>
                <span className="text-xs text-white font-bold block mt-1">{selectedSensor}</span>
                <div className="w-1.5 h-6 bg-teal-500 mx-auto mt-2 rounded-full shadow-inner leading-none"></div>
              </div>

              {/* Central Controller Box */}
              <div className="bg-gradient-to-tr from-cyan-900 to-indigo-950 px-5 py-4 rounded-lg border border-cyan-400 w-full sm:w-48 text-center shadow-2xl relative">
                <span className="block text-[9px] font-mono text-cyan-300 font-bold uppercase">PROCESSOR PINOUT</span>
                <Cpu className="w-7 h-7 mx-auto my-1.5 text-cyan-400 animate-spin" style={{ animationDuration: isSimulating ? '6s' : '0s' }} />
                <span className="text-xs text-white font-bold block mt-1">{selectedController}</span>
                <span className="text-[9px] font-mono text-slate-500 mt-1 block">Safe Volts: VCC 5V</span>
              </div>

              {/* Actuator Box */}
              <div className="bg-slate-900 px-4 py-3 rounded-lg border border-indigo-500/40 w-full sm:w-40 text-center shadow-lg transform transition-transform duration-300 hover:scale-105">
                <span className="block text-[9px] font-mono text-indigo-400 font-bold uppercase">OUTPUT ACTUATOR</span>
                <span className="text-xs text-white font-bold block mt-1">{selectedActuator}</span>
                <div className="w-1.5 h-6 bg-indigo-500 mx-auto mt-2 rounded-full leading-none"></div>
              </div>
            </div>

            {/* Compilation Actions & Live Slider Variables */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              {isSimulating ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                      Adjust Environmental Stimulus ({selectedSensor}):
                    </span>
                    <span className="text-white font-bold">{sliderVal}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderVal}
                    onChange={(e) => setSliderVal(Number(e.target.value))}
                    className="w-full accent-teal-400 cursor-pointer text-xs"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                    <span>Low Condition (Night/Cold/Approach)</span>
                    <span>High Condition (Sunny/Overheat/Clear)</span>
                  </div>
                </div>
              ) : (
                <button
                  id="sandbox-run-trigger"
                  onClick={runCompilation}
                  className="w-full bg-gradient-to-r from-teal-400 via-cyan-500 to-indigo-500 hover:from-teal-500 hover:to-indigo-600 text-slate-950 font-bold py-3 px-4 rounded-md text-xs flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-500/10 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Power up & Compile Circuit</span>
                </button>
              )}
            </div>
          </div>

          {/* Microcontroller Console / Terminal Output */}
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs">
            <h5 className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mb-2.5 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-teal-400" />
              <span>Gnosis Firmware Shell Output</span>
            </h5>
            <div className="space-y-1.5 h-28 overflow-y-auto pr-1 text-slate-300">
              {consoleLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  <span className="text-slate-600 select-none mr-2">$</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Preset Blueprints Selection */}
      <div className="bg-slate-950 px-6 py-4 border-t border-slate-800">
        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3">Turnkey STEM Laboratory Blueprints</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {presetTemplates.map(tmpl => (
            <div
              key={tmpl.id}
              onClick={() => applyTemplate(tmpl)}
              className="bg-slate-900 p-3 rounded border border-slate-800 hover:border-teal-500/40 cursor-pointer transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-xs">{tmpl.name}</span>
                <span className="text-[9px] bg-slate-950 px-1.5 py-0.5 rounded text-cyan-400 font-mono">NEP Setup</span>
              </div>
              <p className="text-[10.5px] text-slate-400 leading-normal mt-1.5 line-clamp-2">
                {tmpl.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
