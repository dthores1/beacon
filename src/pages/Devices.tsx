import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDevices, DeviceType, DeviceStatus } from '../data/mock';
import {
  Search,
  Filter,
  Video,
  Speaker,
  Tv,
  Lock,
  Router,
  Wifi,
  Battery,
  AlertCircle,
  CheckCircle2,
  Plus } from
'lucide-react';
import { AddDeviceFlow } from '../components/AddDeviceFlow';
const TypeIcon = ({
  type,
  className



}: {type: DeviceType;className?: string;}) => {
  switch (type) {
    case 'camera':
      return <Video className={className} />;
    case 'speaker':
      return <Speaker className={className} />;
    case 'tv':
      return <Tv className={className} />;
    case 'lock':
      return <Lock className={className} />;
    case 'mesh_node':
      return <Router className={className} />;
    case 'thermostat':
      return <div className={className} />;
    default:
      return <Wifi className={className} />;
  }
};
const StatusBadge = ({ status }: {status: DeviceStatus;}) => {
  switch (status) {
    case 'online':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 className="w-3 h-3" /> Online
        </span>);

    case 'offline':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
          <AlertCircle className="w-3 h-3" /> Offline
        </span>);

    case 'unstable':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <Wifi className="w-3 h-3" /> Unstable
        </span>);

  }
};
const signalLabel = (
signal: number)
: {
  label: string;
  color: string;
} => {
  if (signal > -50)
  return {
    label: 'Excellent',
    color: 'text-emerald-500'
  };
  if (signal > -65)
  return {
    label: 'Strong',
    color: 'text-emerald-500'
  };
  if (signal > -75)
  return {
    label: 'Good',
    color: 'text-emerald-500'
  };
  if (signal > -85)
  return {
    label: 'Weak',
    color: 'text-amber-500'
  };
  return {
    label: 'Poor',
    color: 'text-rose-500'
  };
};
export function Devices() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<DeviceStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const filteredDevices = mockDevices.filter((d) => {
    if (filter !== 'all' && d.status !== filter) return false;
    if (
    search &&
    !d.name.toLowerCase().includes(search.toLowerCase()) &&
    !d.room.toLowerCase().includes(search.toLowerCase()))

    return false;
    return true;
  });
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-100 tracking-tight">
            Device Management
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage and monitor your devices.
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="relative flex-1 sm:flex-none min-w-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search devices..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-md pl-9 pr-4 py-2 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 w-full sm:w-56 lg:w-64" />
            
          </div>
          <div className="flex bg-slate-900 border border-slate-800 rounded-md p-1 overflow-x-auto scrollbar-hide">
            {(['all', 'online', 'unstable', 'offline'] as const).map((f) =>
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm capitalize transition-colors whitespace-nowrap ${filter === f ? 'bg-slate-800 text-slate-200 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}>
              
                {f}
              </button>
            )}
          </div>
          <button
            onClick={() => setAddOpen(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap">
            
            <Plus className="w-4 h-4" /> Add Device
          </button>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/50 text-xs uppercase tracking-wider text-slate-500">
              <th className="px-6 py-4 font-medium">Device Name</th>
              <th className="px-6 py-4 font-medium">Room</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Signal</th>
              <th className="px-6 py-4 font-medium">Battery</th>
              <th className="px-6 py-4 font-medium">Last Seen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {filteredDevices.map((device) => {
              const sig = signalLabel(device.signal);
              return (
                <tr
                  key={device.id}
                  onClick={() => navigate(`/devices/${device.id}`)}
                  className="hover:bg-slate-800/30 transition-colors cursor-pointer group">
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-emerald-400 transition-colors">
                        <TypeIcon type={device.type} className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-200">
                          {device.name}
                        </div>
                        <div className="text-xs text-slate-500 capitalize">
                          {device.type.replace('_', ' ')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {device.room}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={device.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Wifi className={`w-4 h-4 ${sig.color}`} />
                      <span className="text-slate-300">{sig.label}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {device.battery !== undefined ?
                    <div className="flex items-center gap-2 text-sm">
                        <Battery
                        className={`w-4 h-4 ${device.battery > 20 ? 'text-slate-400' : 'text-rose-500'}`} />
                      
                        <span className="text-slate-300">
                          {device.battery}%
                        </span>
                      </div> :

                    <span className="text-slate-600 text-sm">—</span>
                    }
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {device.lastSeen}
                  </td>
                </tr>);

            })}
          </tbody>
        </table>

        {filteredDevices.length === 0 &&
        <div className="p-12 text-center text-slate-500">
            No devices found matching your criteria.
          </div>
        }
      </div>

      {/* Mobile / tablet card list */}
      <div className="lg:hidden space-y-3">
        {filteredDevices.map((device) => {
          const sig = signalLabel(device.signal);
          return (
            <button
              key={device.id}
              onClick={() => navigate(`/devices/${device.id}`)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-slate-700 active:bg-slate-800/30 transition-colors text-left">
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <TypeIcon type={device.type} className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-200 truncate">
                        {device.name}
                      </div>
                      <div className="text-xs text-slate-500 capitalize mt-0.5">
                        {device.room} • {device.type.replace('_', ' ')}
                      </div>
                    </div>
                    <StatusBadge status={device.status} />
                  </div>

                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-800/60 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Wifi className={`w-3.5 h-3.5 ${sig.color}`} />
                      <span className="text-slate-400">{sig.label}</span>
                    </div>
                    {device.battery !== undefined &&
                    <div className="flex items-center gap-1.5">
                        <Battery
                        className={`w-3.5 h-3.5 ${device.battery > 20 ? 'text-slate-400' : 'text-rose-500'}`} />
                      
                        <span className="text-slate-400">
                          {device.battery}%
                        </span>
                      </div>
                    }
                    <div className="ml-auto text-slate-500">
                      {device.lastSeen}
                    </div>
                  </div>
                </div>
              </div>
            </button>);

        })}

        {filteredDevices.length === 0 &&
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-500">
            No devices found matching your criteria.
          </div>
        }
      </div>
      <AddDeviceFlow open={addOpen} onClose={() => setAddOpen(false)} />
    </div>);

}