import React, { useState, Component } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockDevices, DeviceType } from '../data/mock';
import {
  ArrowLeft,
  Wifi,
  Battery,
  Activity,
  Power,
  RefreshCw,
  BellOff,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Camera,
  Maximize2,
  Circle,
  CheckCircle2,
  ChevronRight,
  Settings,
  Clock,
  Video,
  Tv,
  Speaker,
  Lock,
  Router,
  Trash2,
  Eye,
  EyeOff,
  Users,
  Bell,
  Sun,
  Moon } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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
    default:
      return <Wifi className={className} />;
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
type Tab = 'live' | 'activity' | 'settings';
export function DeviceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const device = mockDevices.find((d) => d.id === id) || mockDevices[0];
  const sig = signalLabel(device.signal);
  const [tab, setTab] = useState<Tab>('live');
  const [muted, setMuted] = useState(true);
  const [talking, setTalking] = useState(false);
  const [recording, setRecording] = useState(false);
  // Settings state
  const [deviceName, setDeviceName] = useState(device.name);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [motionAlerts, setMotionAlerts] = useState(true);
  const [nightVision, setNightVision] = useState(true);
  const [sensitivity, setSensitivity] = useState(65);
  const [recordToCloud, setRecordToCloud] = useState(true);
  const isCamera =
  device.type === 'camera' || device.type === 'doorbell' as any;
  const tabs: {
    id: Tab;
    label: string;
    icon: ComponentType<{
      className?: string;
    }>;
  }[] = [
  {
    id: 'live',
    label: isCamera ? 'Live View' : 'Status',
    icon: isCamera ? Video : Activity
  },
  {
    id: 'activity',
    label: 'Activity',
    icon: Clock
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings
  }];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 min-w-0">
          <button
            onClick={() => navigate('/devices')}
            className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors shrink-0">
            
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
            <TypeIcon type={device.type} className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-semibold text-slate-100 tracking-tight truncate">
                {device.name}
              </h1>
              <span
                className={`px-2 py-0.5 rounded text-xs font-medium border whitespace-nowrap ${device.status === 'online' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : device.status === 'offline' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                
                {device.status === 'online' &&
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 align-middle"></span>
                }
                {device.status.toUpperCase()}
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-1 capitalize">
              {device.room} • {device.type.replace('_', ' ')}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-800">
        <div className="flex gap-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-3 text-sm font-medium transition-colors flex items-center gap-2 relative ${isActive ? 'text-slate-100' : 'text-slate-500 hover:text-slate-300'}`}>
                
                <Icon className="w-4 h-4" />
                {t.label}
                {isActive &&
                <motion.div
                  layoutId="activeDeviceTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />

                }
              </button>);

          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'live' &&
        <motion.div
          key="live"
          initial={{
            opacity: 0,
            y: 8
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.15
          }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
            {/* Live Hero + Controls */}
            <div className="lg:col-span-2 space-y-4">
              {/* Camera Feed */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden relative aspect-video">
                {device.status === 'online' && isCamera ?
              <>
                    {/* Simulated camera feed */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-850 to-slate-900">
                      <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.03)_2px,rgba(255,255,255,0.03)_3px)]"></div>
                      <div className="absolute bottom-1/4 left-1/4 w-1/2 h-1/3 bg-slate-700/40 rounded-lg blur-3xl"></div>
                      <div className="absolute top-1/3 right-1/4 w-1/4 h-1/4 bg-slate-600/30 rounded-full blur-2xl"></div>
                    </div>

                    {/* Live indicators */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-xs font-semibold text-white">
                        <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></div>
                        LIVE
                      </div>
                      {recording &&
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-rose-500/90 rounded text-xs font-semibold text-white">
                          <Circle className="w-2 h-2 fill-white" /> REC
                        </div>
                  }
                    </div>
                    <div className="absolute top-4 right-4 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-xs font-mono text-white">
                      {new Date().toLocaleTimeString()}
                    </div>

                    {/* Bottom info */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <div className="text-sm font-medium text-white drop-shadow-md">
                          {device.name}
                        </div>
                        <div className="text-xs text-slate-300 drop-shadow-md">
                          {device.room} • 1080p • 30fps
                        </div>
                      </div>
                      <button className="p-2 bg-black/50 backdrop-blur-sm hover:bg-black/70 rounded text-white transition-colors">
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>
                  </> :
              device.status === 'offline' ?
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                    <div className="w-14 h-14 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mb-4">
                      <AlertTriangle className="w-6 h-6 text-rose-400" />
                    </div>
                    <h3 className="text-base font-medium text-slate-200 mb-1">
                      Device unreachable
                    </h3>
                    <p className="text-sm text-slate-400 max-w-sm">
                      {device.name} stopped responding {device.lastSeen}. Try
                      recovery or reboot below.
                    </p>
                    <button
                  onClick={() => navigate('/recovery')}
                  className="mt-4 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors">
                  
                      Go to Recovery
                    </button>
                  </div> :

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-slate-500">
                    <TypeIcon
                  type={device.type}
                  className="w-16 h-16 mb-4 opacity-30" />
                
                    <span className="text-sm font-medium capitalize">
                      {device.type.replace('_', ' ')} • Status normal
                    </span>
                  </div>
              }
              </div>

              {/* Live Controls — only for online cameras */}
              {device.status === 'online' && isCamera &&
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1">
                    <button
                  onClick={() => setMuted(!muted)}
                  className={`p-2.5 rounded-lg transition-colors ${muted ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'bg-slate-800 text-emerald-400'}`}
                  title={muted ? 'Unmute' : 'Mute'}>
                  
                      {muted ?
                  <VolumeX className="w-4 h-4" /> :

                  <Volume2 className="w-4 h-4" />
                  }
                    </button>
                    <button
                  onClick={() => setTalking(!talking)}
                  className={`p-2.5 rounded-lg transition-colors ${talking ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
                  title="Two-way talk">
                  
                      {talking ?
                  <Mic className="w-4 h-4" /> :

                  <MicOff className="w-4 h-4" />
                  }
                    </button>
                    <div className="w-px h-6 bg-slate-800 mx-1"></div>
                    <button
                  className="p-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
                  title="Take snapshot">
                  
                      <Camera className="w-4 h-4" />
                    </button>
                    <button
                  onClick={() => setRecording(!recording)}
                  className={`p-2.5 rounded-lg transition-colors ${recording ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
                  title="Record clip">
                  
                      <Circle
                    className={`w-4 h-4 ${recording ? 'fill-rose-400' : ''}`} />
                  
                    </button>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    {talking &&
                <span className="text-emerald-400 font-medium">
                        Talking...
                      </span>
                }
                    {recording &&
                <span className="text-rose-400 font-medium">
                        Recording
                      </span>
                }
                  </div>
                </div>
            }

              {/* Connectivity Timeline */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-sm font-medium text-slate-200">
                    Connectivity (Last 24h)
                  </h3>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <div className="w-2 h-2 rounded-sm bg-emerald-500"></div>{' '}
                      Online
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <div className="w-2 h-2 rounded-sm bg-amber-500"></div>{' '}
                      Unstable
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <div className="w-2 h-2 rounded-sm bg-rose-500"></div>{' '}
                      Offline
                    </span>
                  </div>
                </div>

                <div className="relative h-16">
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-slate-800 rounded-full overflow-hidden flex">
                    <div className="h-full bg-emerald-500/70 w-[60%]"></div>
                    <div className="h-full bg-rose-500/70 w-[5%]"></div>
                    <div className="h-full bg-emerald-500/70 w-[20%]"></div>
                    <div className="h-full bg-amber-500/70 w-[10%]"></div>
                    <div
                    className={`h-full w-[5%] ${device.status === 'offline' ? 'bg-rose-500/70' : 'bg-emerald-500/70'}`}>
                  </div>
                  </div>

                  {/* Hour markers */}
                  <div className="absolute inset-x-0 bottom-0 flex justify-between text-[10px] text-slate-600">
                    <span>24h ago</span>
                    <span>18h</span>
                    <span>12h</span>
                    <span>6h</span>
                    <span>Now</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 mt-5">
                  1 outage and 1 period of instability detected in the last 24
                  hours.
                </p>
              </div>
            </div>

            {/* Right Column: Stats + Diagnostics + Quick Actions */}
            <div className="space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                    Signal
                  </div>
                  <div className="flex items-center gap-2 text-slate-200 font-medium text-sm">
                    <Wifi className={`w-4 h-4 ${sig.color}`} />
                    {sig.label}
                  </div>
                </div>
                {device.battery !== undefined &&
              <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      Battery
                    </div>
                    <div className="flex items-center gap-2 text-slate-200 font-medium text-sm">
                      <Battery
                    className={`w-4 h-4 ${device.battery > 20 ? 'text-emerald-500' : 'text-rose-500'}`} />
                  
                      {device.battery}%
                    </div>
                  </div>
              }
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                    Firmware
                  </div>
                  <div className="text-slate-200 font-medium text-sm">
                    {device.firmware}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                    Last Seen
                  </div>
                  <div className="text-slate-200 font-medium text-sm">
                    {device.lastSeen}
                  </div>
                </div>
                <div className="col-span-2 pt-3 border-t border-slate-800">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                    Network
                  </div>
                  <div className="text-slate-200 font-mono text-xs">
                    {device.ip} • {device.mac}
                  </div>
                </div>
              </div>

              {/* Smart Diagnostics */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-medium text-slate-200 mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" /> Diagnostics
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-slate-300">Firmware up to date</span>
                  </li>
                  {device.signal < -75 ?
                <li className="flex items-start gap-3 text-sm">
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-slate-300">
                        Weak Wi-Fi signal — consider moving closer to a mesh
                        node
                      </span>
                    </li> :

                <li className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-slate-300">
                        Signal strength is healthy
                      </span>
                    </li>
                }
                  {device.status === 'offline' &&
                <li className="flex items-start gap-3 text-sm">
                      <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span className="text-slate-300">
                        Device unreachable — parent node may be offline
                      </span>
                    </li>
                }
                </ul>
              </div>

              {/* Quick Actions */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2">
                <button className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors text-left">
                  <RefreshCw className="w-4 h-4 text-slate-400" /> Reconnect
                </button>
                <button className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors text-left">
                  <Power className="w-4 h-4 text-slate-400" /> Reboot Device
                </button>
                <button className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors text-left">
                  <ShieldCheck className="w-4 h-4 text-slate-400" /> Test
                  Connection
                </button>
              </div>
            </div>
          </motion.div>
        }

        {tab === 'activity' &&
        <motion.div
          key="activity"
          initial={{
            opacity: 0,
            y: 8
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.15
          }}>
          
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-medium text-slate-200">
                    Recent Activity
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Motion clips, status changes, and events
                  </p>
                </div>
                <div className="flex bg-slate-950 border border-slate-800 rounded-md p-1">
                  {['All', 'Motion', 'Status'].map((f) =>
                <button
                  key={f}
                  className={`px-3 py-1 text-xs font-medium rounded-sm ${f === 'All' ? 'bg-slate-800 text-slate-200' : 'text-slate-500 hover:text-slate-300'}`}>
                  
                      {f}
                    </button>
                )}
                </div>
              </div>
              <div className="divide-y divide-slate-800/50">
                {[
              {
                icon: Video,
                time: '12s ago',
                title: 'Motion captured',
                desc: '8 second clip recorded',
                type: 'motion'
              },
              {
                icon: AlertTriangle,
                time: '4m ago',
                title: 'Connection lost',
                desc: 'Device became unreachable',
                type: 'alert'
              },
              {
                icon: Video,
                time: '2h ago',
                title: 'Motion captured',
                desc: '12 second clip recorded',
                type: 'motion'
              },
              {
                icon: CheckCircle2,
                time: '3h ago',
                title: 'Firmware updated',
                desc: 'Updated to v2.4.2 successfully',
                type: 'success'
              },
              {
                icon: Video,
                time: '5h ago',
                title: 'Motion captured',
                desc: '6 second clip recorded',
                type: 'motion'
              },
              {
                icon: Eye,
                time: 'Yesterday',
                title: 'Viewed by Sarah',
                desc: 'Remote view from iPhone',
                type: 'info'
              },
              {
                icon: Battery,
                time: '2 days ago',
                title: 'Battery replaced',
                desc: 'Charge level reset to 100%',
                type: 'info'
              }].
              map((event, idx) => {
                const Icon = event.icon;
                return (
                  <div
                    key={idx}
                    className="px-5 py-4 flex items-center gap-4 hover:bg-slate-800/30 transition-colors cursor-pointer">
                    
                      <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center border shrink-0 ${event.type === 'alert' ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' : event.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : event.type === 'motion' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                      
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-200">
                          {event.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {event.desc}
                        </p>
                      </div>
                      <span className="text-xs text-slate-500 whitespace-nowrap">
                        {event.time}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-600" />
                    </div>);

              })}
              </div>
            </div>
          </motion.div>
        }

        {tab === 'settings' &&
        <motion.div
          key="settings"
          initial={{
            opacity: 0,
            y: 8
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.15
          }}
          className="space-y-6">
          
            {/* General */}
            <SettingsSection title="General">
              <SettingRow
              label="Device Name"
              description="Used across the app and in notifications">
              
                <input
                type="text"
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-md px-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 w-56" />
              
              </SettingRow>
              <SettingRow
              label="Room"
              description="Group this device with others in the same space">
              
                <select className="bg-slate-950 border border-slate-800 rounded-md px-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 w-56">
                  <option>{device.room}</option>
                  <option>Living Room</option>
                  <option>Kitchen</option>
                  <option>Front Yard</option>
                  <option>Garage</option>
                </select>
              </SettingRow>
            </SettingsSection>

            {/* Notifications */}
            <SettingsSection title="Notifications">
              <SettingRow
              label="Enable Notifications"
              description="Get alerts about this device"
              icon={Bell}>
              
                <Toggle value={notifEnabled} onChange={setNotifEnabled} />
              </SettingRow>
              {isCamera &&
            <SettingRow
              label="Motion Alerts"
              description="Notify when motion is detected"
              icon={Activity}>
              
                  <Toggle value={motionAlerts} onChange={setMotionAlerts} />
                </SettingRow>
            }
            </SettingsSection>

            {/* Camera-specific */}
            {isCamera &&
          <SettingsSection title="Camera">
                <SettingRow
              label="Night Vision"
              description="Automatically activates in low light"
              icon={Moon}>
              
                  <Toggle value={nightVision} onChange={setNightVision} />
                </SettingRow>
                <SettingRow
              label="Cloud Recording"
              description="Store motion clips for 30 days"
              icon={Video}>
              
                  <Toggle value={recordToCloud} onChange={setRecordToCloud} />
                </SettingRow>
                <div className="px-5 py-4 border-t border-slate-800/50">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-sm font-medium text-slate-200">
                        Motion Sensitivity
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Higher values detect smaller movements
                      </div>
                    </div>
                    <span className="text-sm font-mono text-emerald-400">
                      {sensitivity}
                    </span>
                  </div>
                  <input
                type="range"
                min="0"
                max="100"
                value={sensitivity}
                onChange={(e) => setSensitivity(Number(e.target.value))}
                className="w-full accent-emerald-500" />
              
                  <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                    <span>Low</span>
                    <span>Medium</span>
                    <span>High</span>
                  </div>
                </div>
              </SettingsSection>
          }

            {/* Sharing */}
            <SettingsSection title="Who can access this">
              <div className="px-5 py-4 space-y-3">
                {[
              {
                name: 'Alex Chen',
                role: 'Owner',
                initials: 'AC',
                color:
                'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
              },
              {
                name: 'Sarah Chen',
                role: 'Admin',
                initials: 'SC',
                color: 'bg-sky-500/20 text-sky-400 border-sky-500/30'
              },
              {
                name: 'Jordan Chen',
                role: 'Member',
                initials: 'JC',
                color:
                'bg-violet-500/20 text-violet-400 border-violet-500/30'
              }].
              map((u) =>
              <div
                key={u.name}
                className="flex items-center justify-between">
                
                    <div className="flex items-center gap-3">
                      <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border ${u.color}`}>
                    
                        {u.initials}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-200">
                          {u.name}
                        </div>
                        <div className="text-xs text-slate-500">{u.role}</div>
                      </div>
                    </div>
                    <button className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                      Manage
                    </button>
                  </div>
              )}
                <button
                onClick={() => navigate('/trust')}
                className="flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 mt-2 transition-colors">
                
                  <Users className="w-4 h-4" /> Manage all access
                </button>
              </div>
            </SettingsSection>

            {/* Advanced / Danger */}
            <SettingsSection title="Advanced">
              <button className="w-full px-5 py-3 text-sm text-slate-300 hover:bg-slate-800/40 transition-colors text-left border-b border-slate-800/50 flex items-center justify-between">
                <span className="flex items-center gap-3">
                  <RefreshCw className="w-4 h-4 text-slate-400" /> Reset Device
                </span>
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </button>
              <button className="w-full px-5 py-3 text-sm text-rose-400 hover:bg-rose-500/5 transition-colors text-left flex items-center justify-between">
                <span className="flex items-center gap-3">
                  <Trash2 className="w-4 h-4" /> Remove from Beacon
                </span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>
            </SettingsSection>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
// ---------- Setting helpers ----------
function SettingsSection({
  title,
  children



}: {title: string;children: React.ReactNode;}) {
  return (
    <div>
      <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 px-1">
        {title}
      </h3>
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-800/50">
        {children}
      </div>
    </div>);

}
function SettingRow({
  label,
  description,
  icon: Icon,
  children







}: {label: string;description?: string;icon?: ComponentType<{className?: string;}>;children: React.ReactNode;}) {
  return (
    <div className="px-5 py-4 flex items-center justify-between gap-4">
      <div className="flex items-start gap-3 min-w-0">
        {Icon &&
        <div className="w-8 h-8 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shrink-0">
            <Icon className="w-4 h-4" />
          </div>
        }
        <div className="min-w-0">
          <div className="text-sm font-medium text-slate-200">{label}</div>
          {description &&
          <div className="text-xs text-slate-500 mt-0.5">{description}</div>
          }
        </div>
      </div>
      <div className="shrink-0">{children}</div>
    </div>);

}
function Toggle({
  value,
  onChange



}: {value: boolean;onChange: (v: boolean) => void;}) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-10 h-6 rounded-full relative transition-colors ${value ? 'bg-emerald-500' : 'bg-slate-700'}`}>
      
      <div
        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${value ? 'left-[18px]' : 'left-0.5'}`} />
      
    </button>);

}