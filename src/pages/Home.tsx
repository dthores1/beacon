import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Wifi,
  ShieldAlert,
  Activity,
  ChevronRight,
  BatteryWarning,
  Router } from
'lucide-react';
import { mockAlerts, mockRooms, mockDevices } from '../data/mock';
import { HomeStatusCard } from '../components/HomeStatusCard';
import { LiveActivityFeed } from '../components/LiveActivityFeed';
export function Home() {
  const offlineCount = mockDevices.filter((d) => d.status === 'offline').length;
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Top Section: Health Score & Home Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Health Score */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Activity className="w-32 h-32 text-amber-500" />
          </div>

          <div className="relative">
            <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">
              Home Health
            </h2>
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
              <span className="text-2xl font-semibold tracking-tight text-amber-400">
                Attention Needed
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-2">
              4 devices offline, 1 weak signal
            </p>
          </div>

          <div className="mt-6 space-y-3 relative">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400 flex items-center gap-2">
                <Router className="w-4 h-4 text-rose-400" /> Offline Devices
              </span>
              <span className="text-slate-200 font-medium">{offlineCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400 flex items-center gap-2">
                <Wifi className="w-4 h-4 text-amber-400" /> Weak Connectivity
              </span>
              <span className="text-slate-200 font-medium">1</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400" /> Security
                Alerts
              </span>
              <span className="text-slate-200 font-medium">1</span>
            </div>
          </div>
        </div>

        {/* Home Status / Mode Switcher */}
        <div className="lg:col-span-2">
          <HomeStatusCard />
        </div>
      </div>

      {/* Quick Status Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="text-slate-400 text-sm mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Cameras Online
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            5 <span className="text-slate-500 text-lg font-normal">/ 6</span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="text-slate-400 text-sm mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Doors Locked
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            2 <span className="text-slate-500 text-lg font-normal">/ 2</span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="text-slate-400 text-sm mb-2 flex items-center gap-2">
            <Wifi className="w-4 h-4 text-emerald-500" /> Wi-Fi Strength
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            Good{' '}
            <span className="text-slate-500 text-sm font-normal ml-2">
              Avg -55 dBm
            </span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="text-slate-400 text-sm mb-2 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" /> Active Automations
          </div>
          <div className="text-2xl font-semibold text-slate-200">
            8{' '}
            <span className="text-slate-500 text-sm font-normal ml-2">
              Running
            </span>
          </div>
        </div>
      </div>

      {/* Alerts + Live Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-slate-200">
              Critical Alerts
            </h3>
            <Link
              to="/recovery"
              className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
              
              Go to Recovery <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {mockAlerts.map((alert) =>
            <div
              key={alert.id}
              className={`bg-slate-900 border-l-4 border-y border-r border-slate-800 rounded-r-xl p-4 flex gap-4 items-start cursor-pointer hover:bg-slate-800/50 transition-colors ${alert.severity === 'critical' ? 'border-l-rose-500' : 'border-l-amber-500'}`}>
              
                <div
                className={`mt-0.5 ${alert.severity === 'critical' ? 'text-rose-500' : 'text-amber-500'}`}>
                
                  {alert.severity === 'critical' ?
                <AlertCircle className="w-5 h-5" /> :

                <BatteryWarning className="w-5 h-5" />
                }
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-slate-200">
                    {alert.title}
                  </h4>
                  <p className="text-sm text-slate-400 mt-1">
                    {alert.description}
                  </p>
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap">
                  {alert.time}
                </span>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-slate-200">
              What's happening
            </h3>
            <Link
              to="/security"
              className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
              
              Security Center <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <LiveActivityFeed />
        </div>
      </div>

      {/* Room Rail */}
      <div>
        <h3 className="text-lg font-medium text-slate-200 mb-4">Rooms</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x scrollbar-hide">
          {mockRooms.map((room) =>
          <Link
            key={room.name}
            to={`/devices?room=${encodeURIComponent(room.name)}`}
            className="snap-start shrink-0 w-64 bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors group">
            
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-slate-200 group-hover:text-emerald-400 transition-colors">
                  {room.name}
                </h4>
                {room.alertCount > 0 &&
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              }
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex flex-col">
                  <span className="text-slate-500 text-xs uppercase tracking-wider">
                    Devices
                  </span>
                  <span className="text-slate-300 font-medium">
                    {room.deviceCount}
                  </span>
                </div>
                <div className="w-px h-8 bg-slate-800"></div>
                <div className="flex flex-col">
                  <span className="text-slate-500 text-xs uppercase tracking-wider">
                    Status
                  </span>
                  {room.offlineCount > 0 ?
                <span className="text-rose-400 font-medium">
                      {room.offlineCount} Offline
                    </span> :

                <span className="text-emerald-400 font-medium">
                      All Online
                    </span>
                }
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>);

}