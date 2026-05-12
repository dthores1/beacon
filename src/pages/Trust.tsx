import React, { useState, Component } from 'react';
import {
  Shield,
  Fingerprint,
  Smartphone,
  Key,
  History,
  Globe,
  UserPlus,
  MoreHorizontal,
  Crown,
  ShieldCheck,
  Users,
  Eye } from
'lucide-react';
import { mockSecurityEvents, mockSessions } from '../data/mock';
import { mockSharedUsers, AccessLevel } from '../data/sharedUsers';
import { InviteUserModal } from '../components/InviteUserModal';
const accessLevelMeta: Record<
  AccessLevel,
  {
    label: string;
    icon: ComponentType<{
      className?: string;
    }>;
    color: string;
  }> =
{
  owner: {
    label: 'Owner',
    icon: Crown,
    color: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
  },
  admin: {
    label: 'Admin',
    icon: ShieldCheck,
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  member: {
    label: 'Member',
    icon: Users,
    color: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
  },
  guest: {
    label: 'Guest',
    icon: Eye,
    color: 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
};
export function Trust() {
  const [inviteOpen, setInviteOpen] = useState(false);
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-slate-100 tracking-tight">
          Sharing & Security
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage household access, sessions, and security events.
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Key className="w-5 h-5 text-emerald-500" />
            </div>
            <span className="text-xs font-medium text-emerald-400 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded">
              Enabled
            </span>
          </div>
          <h3 className="text-sm font-medium text-slate-200">
            Two-Factor Auth
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Authenticator app active
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Fingerprint className="w-5 h-5 text-emerald-500" />
            </div>
            <span className="text-xs font-medium text-emerald-400 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded">
              Enabled
            </span>
          </div>
          <h3 className="text-sm font-medium text-slate-200">Biometrics</h3>
          <p className="text-xs text-slate-500 mt-1">
            Face ID for cameras & locks
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-slate-400" />
            </div>
            <span className="text-lg font-semibold text-slate-200">3</span>
          </div>
          <h3 className="text-sm font-medium text-slate-200">
            Trusted Devices
          </h3>
          <p className="text-xs text-slate-500 mt-1">Allowed to manage home</p>
        </div>
      </div>

      {/* Household Access — Shared Users */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-medium text-slate-200 flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-400" /> Household Access
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {mockSharedUsers.length} people have access to your home
            </p>
          </div>
          <button
            onClick={() => setInviteOpen(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
            
            <UserPlus className="w-4 h-4" /> Invite
          </button>
        </div>

        <div className="divide-y divide-slate-800/50">
          {mockSharedUsers.map((user) => {
            const meta = accessLevelMeta[user.accessLevel];
            const RoleIcon = meta.icon;
            const enabledPerms = Object.entries(user.permissions).
            filter(([_, v]) => v).
            map(([k]) => k);
            return (
              <div
                key={user.id}
                className="p-5 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-medium text-sm border shrink-0 ${user.avatarColor}`}>
                    
                    {user.avatarInitials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-medium text-slate-200">
                        {user.name}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded border ${meta.color}`}>
                        
                        <RoleIcon className="w-3 h-3" /> {meta.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{user.email}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                      <span>
                        {user.accessLevel === 'owner' ?
                        'Owner' :
                        `Added ${user.addedDate}`}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span>{user.lastActive}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span>{enabledPerms.length}/4 device categories</span>
                    </div>
                  </div>
                </div>

                {user.accessLevel !== 'owner' &&
                <button className="p-2 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors shrink-0">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                }
              </div>);

          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Sessions */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-base font-medium text-slate-200 flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400" /> Active Sessions
            </h2>
            <button className="text-xs text-rose-400 hover:text-rose-300 font-medium">
              Revoke All
            </button>
          </div>
          <div className="divide-y divide-slate-800/50">
            {mockSessions.map((session) =>
            <div
              key={session.id}
              className="p-5 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
              
                <div className="flex items-center gap-4">
                  <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border ${session.active ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                  
                    {session.device.includes('iPhone') ?
                  <Smartphone className="w-5 h-5" /> :

                  <Globe className="w-5 h-5" />
                  }
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-200 flex items-center gap-2">
                      {session.device}
                      {session.active &&
                    <span className="text-[10px] uppercase tracking-wider bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">
                          Current
                        </span>
                    }
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {session.location} • {session.ip}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">{session.lastSeen}</p>
                  {!session.active &&
                <button className="text-xs text-slate-500 hover:text-rose-400 mt-1 transition-colors">
                      Revoke
                    </button>
                }
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Security Events Feed */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-800">
            <h2 className="text-base font-medium text-slate-200 flex items-center gap-2">
              <History className="w-4 h-4 text-slate-400" /> Security Events
            </h2>
          </div>
          <div className="p-5">
            <div className="relative border-l border-slate-800 ml-3 space-y-6 pb-4">
              {mockSecurityEvents.map((event) =>
              <div key={event.id} className="relative pl-6">
                  <div
                  className={`absolute -left-1.5 top-1 w-3 h-3 rounded-full border-2 border-slate-900 ${event.type === 'alert' ? 'bg-rose-500' : event.type === 'login' ? 'bg-emerald-500' : 'bg-slate-500'}`}>
                </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      {event.event}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      By {event.user} • {event.time}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <InviteUserModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
    </div>);

}