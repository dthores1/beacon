import React, { useState, Component } from 'react';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Home as HomeIcon,
  Moon,
  Plane,
  Lock,
  Bell } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { homeModes, HomeMode } from '../data/security';
const modeIcons: Record<
  HomeMode,
  ComponentType<{
    className?: string;
  }>> =
{
  home: HomeIcon,
  away: Plane,
  night: Moon,
  vacation: Plane
};
export function HomeStatusCard() {
  const [mode, setMode] = useState<HomeMode>('home');
  const isArmed = mode !== 'home';
  const currentMode = homeModes.find((m) => m.value === mode)!;
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-[0.07] pointer-events-none">
        <ShieldCheck className="w-32 h-32 text-emerald-500" />
      </div>

      <div className="relative">
        {/* Status Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">
              Home Status
            </h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping opacity-60"></div>
              </div>
              <span className="text-2xl font-semibold tracking-tight text-emerald-400">
                {isArmed ? `Armed — ${currentMode.label}` : 'Secure'}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-2">
              {currentMode.description}
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-4 gap-2 mb-5">
          {homeModes.map((m) => {
            const Icon = modeIcons[m.value];
            const isActive = mode === m.value;
            return (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`p-3 rounded-lg border transition-all flex flex-col items-center gap-1.5 ${isActive ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'}`}>
                
                <Icon className="w-4 h-4" />
                <span className="text-xs font-medium">{m.label}</span>
              </button>);

          })}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 pt-5 border-t border-slate-800">
          <div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">
              Cameras
            </div>
            <div className="text-sm font-medium text-slate-200 mt-1 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>5
              active
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">
              Doors
            </div>
            <div className="text-sm font-medium text-slate-200 mt-1 flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-emerald-500" />
              All locked
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">
              Sensors
            </div>
            <div className="text-sm font-medium text-slate-200 mt-1 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>1
              open
            </div>
          </div>
        </div>
      </div>
    </div>);

}