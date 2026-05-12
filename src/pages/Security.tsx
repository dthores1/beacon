import React, { useState, Component } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  ShieldCheck,
  Video,
  DoorOpen,
  AlertTriangle,
  Volume2,
  Phone,
  Eye,
  Activity,
  Lock,
  Bell,
  Home as HomeIcon,
  Moon,
  Plane,
  Briefcase } from
'lucide-react';
import { motion } from 'framer-motion';
import {
  mockCameras,
  mockSensors,
  mockLiveEvents,
  homeModes,
  HomeMode } from
'../data/security';
const modeIcons: Record<
  HomeMode,
  ComponentType<{
    className?: string;
  }>> =
{
  home: HomeIcon,
  away: Briefcase,
  night: Moon,
  vacation: Plane
};
export function Security() {
  const [mode, setMode] = useState<HomeMode>('home');
  const currentMode = homeModes.find((m) => m.value === mode)!;
  const isArmed = mode !== 'home';
  const onlineCameras = mockCameras.filter((c) => c.status === 'online');
  const motionCameras = mockCameras.filter((c) => c.motion);
  const openSensors = mockSensors.filter((s) => s.state === 'open');
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-semibold text-slate-100 tracking-tight">
          Security Center
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Active monitoring, cameras, and emergency response.
        </p>
      </div>

      {/* Hero: Mode + Status */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                Home Mode
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-500 animate-ping opacity-60"></div>
                </div>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-100">
                  {isArmed ? `Armed — ${currentMode.label}` : 'Home Secure'}
                </h2>
              </div>
              <p className="text-sm text-slate-400 mt-2">
                {currentMode.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                <Volume2 className="w-4 h-4" /> Sound Alarm
              </button>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" /> Emergency
              </button>
            </div>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 md:grid-cols-4">
          {homeModes.map((m) => {
            const Icon = modeIcons[m.value];
            const isActive = mode === m.value;
            return (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`p-5 border-r border-slate-800 last:border-r-0 transition-all text-left relative ${isActive ? 'bg-emerald-500/5' : 'hover:bg-slate-800/30'}`}>
                
                {isActive &&
                <motion.div
                  layoutId="activeMode"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />

                }
                <Icon
                  className={`w-5 h-5 mb-2 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                
                <div
                  className={`text-sm font-medium ${isActive ? 'text-emerald-400' : 'text-slate-200'}`}>
                  
                  {m.label}
                </div>
                <div className="text-xs text-slate-500 mt-1 line-clamp-2">
                  {m.description}
                </div>
              </button>);

          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <Video className="w-4 h-4 text-emerald-500" /> Cameras Active
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            {onlineCameras.length}{' '}
            <span className="text-slate-500 text-lg font-normal">
              / {mockCameras.length}
            </span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <Activity className="w-4 h-4 text-amber-500" /> Recent Motion
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            {motionCameras.length}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <Lock className="w-4 h-4 text-emerald-500" /> Doors Locked
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            2 <span className="text-slate-500 text-lg font-normal">/ 2</span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <DoorOpen
              className={`w-4 h-4 ${openSensors.length > 0 ? 'text-amber-500' : 'text-emerald-500'}`} />
            {' '}
            Open Sensors
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            {openSensors.length}
          </div>
        </div>
      </div>

      {/* Live Cameras */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-slate-200 flex items-center gap-2">
            <Video className="w-5 h-5 text-slate-400" /> Live Cameras
          </h3>
          <button className="text-sm text-emerald-400 hover:text-emerald-300">
            View all
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {mockCameras.map((cam) =>
          <Link
            key={cam.id}
            to={`/devices/${cam.deviceId}`}
            className="relative aspect-video bg-slate-900 border border-slate-800 rounded-xl overflow-hidden group cursor-pointer hover:border-slate-700 transition-colors block">
            
              {/* Fake camera feed background */}
              <div
              className={`absolute inset-0 ${cam.status === 'online' ? 'bg-gradient-to-br from-slate-800 via-slate-850 to-slate-900' : 'bg-slate-950'}`}>
              
                {cam.status === 'online' &&
              <>
                    {/* Subtle scanlines effect */}
                    <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.03)_2px,rgba(255,255,255,0.03)_3px)]"></div>
                    {/* Vague shape suggesting a scene */}
                    <div className="absolute bottom-1/3 left-1/4 w-1/2 h-1/3 bg-slate-700/30 rounded-lg blur-2xl"></div>
                  </>
              }
              </div>

              {/* Status overlay */}
              <div className="absolute inset-0 p-3 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  {cam.status === 'online' ?
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/40 backdrop-blur-sm rounded text-xs font-medium text-white">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></div>
                      LIVE
                    </div> :

                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/40 backdrop-blur-sm rounded text-xs font-medium text-rose-400">
                      OFFLINE
                    </div>
                }
                  {cam.motion &&
                <div className="px-2 py-1 bg-amber-500 text-amber-950 rounded text-xs font-semibold tracking-wide">
                      MOTION
                    </div>
                }
                </div>

                <div>
                  <div className="text-sm font-medium text-white drop-shadow-md">
                    {cam.name}
                  </div>
                  <div className="text-xs text-slate-300 drop-shadow-md flex items-center gap-2">
                    <span>{cam.room}</span>
                    {cam.lastMotion &&
                  <span className="text-amber-300">• {cam.lastMotion}</span>
                  }
                  </div>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sensors */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-800">
            <h3 className="text-base font-medium text-slate-200 flex items-center gap-2">
              <Shield className="w-4 h-4 text-slate-400" /> Sensors
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Doors, windows, and motion detectors
            </p>
          </div>
          <div className="divide-y divide-slate-800/50">
            {mockSensors.map((sensor) =>
            <div
              key={sensor.id}
              className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
              
                <div className="flex items-center gap-3">
                  <div
                  className={`w-8 h-8 rounded-md flex items-center justify-center border ${sensor.state === 'open' || sensor.state === 'triggered' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                  
                    {sensor.type === 'door' || sensor.type === 'window' ?
                  <DoorOpen className="w-4 h-4" /> :

                  <Eye className="w-4 h-4" />
                  }
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-200">
                      {sensor.name}
                    </div>
                    <div className="text-xs text-slate-500 capitalize">
                      {sensor.room} • {sensor.type}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                  className={`text-xs font-medium capitalize ${sensor.state === 'open' ? 'text-amber-400' : sensor.state === 'triggered' ? 'text-rose-400' : 'text-emerald-400'}`}>
                  
                    {sensor.state}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Events */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-800">
            <h3 className="text-base font-medium text-slate-200 flex items-center gap-2">
              <Activity className="w-4 h-4 text-slate-400" /> Recent Events
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Motion, entries, and access
            </p>
          </div>
          <div className="divide-y divide-slate-800/50 max-h-96 overflow-y-auto">
            {mockLiveEvents.map((event) => {
              const isRecent = event.timestamp < 60;
              return (
                <div
                  key={event.id}
                  className="px-5 py-3.5 flex items-start justify-between gap-3 hover:bg-slate-800/30 transition-colors">
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-200">{event.title}</p>
                    {event.location &&
                    <p className="text-xs text-slate-500 mt-0.5">
                        {event.location}
                      </p>
                    }
                  </div>
                  <span
                    className={`text-xs whitespace-nowrap ${isRecent ? 'text-emerald-400 font-medium' : 'text-slate-500'}`}>
                    
                    {event.time}
                  </span>
                </div>);

            })}
          </div>
        </div>
      </div>
    </div>);

}