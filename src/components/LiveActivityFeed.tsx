import React, { Component } from 'react';
import {
  Activity,
  DoorOpen,
  UserCheck,
  Video,
  Shield,
  Volume2 } from
'lucide-react';
import { mockLiveEvents, LiveEvent } from '../data/security';
const eventStyles: Record<
  LiveEvent['type'],
  {
    icon: ComponentType<{
      className?: string;
    }>;
    color: string;
    bg: string;
  }> =
{
  motion: {
    icon: Activity,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20'
  },
  entry: {
    icon: DoorOpen,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20'
  },
  arrival: {
    icon: UserCheck,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20'
  },
  alarm: {
    icon: Volume2,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/20'
  },
  mode: {
    icon: Shield,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20'
  },
  camera: {
    icon: Video,
    color: 'text-slate-400',
    bg: 'bg-slate-500/10 border-slate-500/20'
  }
};
export function LiveActivityFeed() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden h-full flex flex-col">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <h3 className="text-base font-medium text-slate-200 flex items-center gap-2">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-60"></div>
          </div>
          Live Activity
        </h3>
        <span className="text-xs text-slate-500">Last hour</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {mockLiveEvents.map((event, idx) => {
          const style = eventStyles[event.type];
          const Icon = style.icon;
          const isRecent = event.timestamp < 60;
          return (
            <div
              key={event.id}
              className="flex items-start gap-3 p-4 border-b border-slate-800/50 last:border-b-0 hover:bg-slate-800/30 transition-colors">
              
              <div
                className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${style.bg}`}>
                
                <Icon className={`w-3.5 h-3.5 ${style.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-slate-200 leading-tight">
                    {event.title}
                  </p>
                  <span
                    className={`text-xs whitespace-nowrap shrink-0 ${isRecent ? 'text-emerald-400 font-medium' : 'text-slate-500'}`}>
                    
                    {event.time}
                  </span>
                </div>
                {event.location &&
                <p className="text-xs text-slate-500 mt-0.5">
                    {event.location}
                  </p>
                }
              </div>
            </div>);

        })}
      </div>
    </div>);

}