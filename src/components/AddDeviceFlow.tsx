import React, { useEffect, useState, createElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Search,
  Video,
  Speaker,
  Tv,
  Lock,
  Router,
  Wifi,
  Bluetooth,
  ChevronRight,
  ChevronLeft,
  Check,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  MapPin,
  Sparkles,
  Battery,
  Activity,
  Radio,
  Signal,
  Shield,
  Users,
  Bell,
  Zap,
  Home as HomeIcon } from
'lucide-react';
interface AddDeviceFlowProps {
  open: boolean;
  onClose: () => void;
}
interface DetectedDevice {
  id: string;
  name: string;
  manufacturer: string;
  type: 'camera' | 'speaker' | 'tv' | 'lock' | 'thermostat';
  compatibility: 'full' | 'partial' | 'unsupported';
  signal: number;
}
const detectedDevices: DetectedDevice[] = [
{
  id: 'nd1',
  name: 'Ring Doorbell Pro',
  manufacturer: 'Ring',
  type: 'camera',
  compatibility: 'full',
  signal: -52
},
{
  id: 'nd2',
  name: 'Echo Show 8',
  manufacturer: 'Amazon',
  type: 'speaker',
  compatibility: 'full',
  signal: -61
},
{
  id: 'nd3',
  name: 'Nest Cam Outdoor',
  manufacturer: 'Google',
  type: 'camera',
  compatibility: 'full',
  signal: -68
},
{
  id: 'nd4',
  name: 'Smart Lock V3',
  manufacturer: 'August',
  type: 'lock',
  compatibility: 'partial',
  signal: -72
}];

const typeIcons = {
  camera: Video,
  speaker: Speaker,
  tv: Tv,
  lock: Lock,
  thermostat: Activity
};
export function AddDeviceFlow({ open, onClose }: AddDeviceFlowProps) {
  const [step, setStep] = useState(1);
  const [scanning, setScanning] = useState(true);
  const [visibleCount, setVisibleCount] = useState(0);
  const [selected, setSelected] = useState<DetectedDevice | null>(null);
  const [connectProgress, setConnectProgress] = useState(0);
  const [placementTested, setPlacementTested] = useState(false);
  const [deviceName, setDeviceName] = useState('');
  const [room, setRoom] = useState('Front Yard');
  const [accessLevel, setAccessLevel] = useState<'all' | 'admins'>('all');
  const [enableMotion, setEnableMotion] = useState(true);
  const [enableAutomation, setEnableAutomation] = useState(true);
  const totalSteps = 5;
  // Discovery animation
  useEffect(() => {
    if (open && step === 1) {
      setScanning(true);
      setVisibleCount(0);
      const stopScan = setTimeout(() => setScanning(false), 2200);
      const intervals: ReturnType<typeof setTimeout>[] = [];
      detectedDevices.forEach((_, idx) => {
        intervals.push(
          setTimeout(() => setVisibleCount(idx + 1), 600 + idx * 500)
        );
      });
      return () => {
        clearTimeout(stopScan);
        intervals.forEach(clearTimeout);
      };
    }
  }, [open, step]);
  // Connect step animation
  useEffect(() => {
    if (step === 3) {
      setConnectProgress(0);
      const stages = [0, 33, 66, 100];
      stages.forEach((p, idx) => {
        setTimeout(() => setConnectProgress(p), idx * 900);
      });
    }
  }, [step]);
  // Placement validation
  useEffect(() => {
    if (step === 4) {
      setPlacementTested(false);
      const t = setTimeout(() => setPlacementTested(true), 2500);
      return () => clearTimeout(t);
    }
  }, [step]);
  const reset = () => {
    setStep(1);
    setSelected(null);
    setDeviceName('');
    setRoom('Front Yard');
    setConnectProgress(0);
    setPlacementTested(false);
  };
  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };
  const handleSelect = (device: DetectedDevice) => {
    setSelected(device);
    setDeviceName(device.name);
    setStep(2);
  };
  const signalLabel = (signal: number) => {
    if (signal > -60)
    return {
      label: 'Strong',
      color: 'text-emerald-400',
      bar: 'bg-emerald-500'
    };
    if (signal > -75)
    return {
      label: 'Good',
      color: 'text-emerald-400',
      bar: 'bg-emerald-500'
    };
    if (signal > -85)
    return {
      label: 'Weak',
      color: 'text-amber-400',
      bar: 'bg-amber-500'
    };
    return {
      label: 'Poor',
      color: 'text-rose-400',
      bar: 'bg-rose-500'
    };
  };
  return (
    <AnimatePresence>
      {open &&
      <>
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" />
        

          <motion.div
          initial={{
            opacity: 0,
            scale: 0.97,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.97,
            y: 20
          }}
          transition={{
            duration: 0.2,
            ease: 'easeOut'
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl pointer-events-auto shadow-2xl shadow-black/50 flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between shrink-0">
                <div>
                  <h2 className="text-base font-medium text-slate-100">
                    Add a device
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Step {step} of {totalSteps}
                  </p>
                </div>
                <button
                onClick={handleClose}
                className="p-1.5 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors">
                
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress bar */}
              <div className="px-6 pt-4 shrink-0">
                <div className="flex gap-1.5">
                  {Array.from({
                  length: totalSteps
                }).map((_, idx) =>
                <div
                  key={idx}
                  className={`h-1 flex-1 rounded-full transition-colors ${idx < step ? 'bg-emerald-500' : 'bg-slate-800'}`} />

                )}
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-6 flex-1 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {/* STEP 1: DISCOVERY */}
                  {step === 1 &&
                <motion.div
                  key="step1"
                  initial={{
                    opacity: 0,
                    x: 20
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  exit={{
                    opacity: 0,
                    x: -20
                  }}
                  transition={{
                    duration: 0.15
                  }}>
                  
                      <div className="mb-6">
                        <h3 className="text-lg font-medium text-slate-100 mb-1">
                          Looking for devices
                        </h3>
                        <p className="text-sm text-slate-400">
                          Make sure your new device is powered on and in pairing
                          mode.
                        </p>
                      </div>

                      {/* Radar visual */}
                      <div className="relative h-32 mb-6 flex items-center justify-center">
                        <div
                      className={`relative ${scanning ? '' : 'opacity-40'}`}>
                      
                          {scanning &&
                      <>
                              <div className="absolute inset-0 w-24 h-24 rounded-full border border-emerald-500/30 animate-ping" />
                              <div
                          className="absolute inset-0 w-24 h-24 rounded-full border border-emerald-500/20 animate-ping"
                          style={{
                            animationDelay: '0.5s'
                          }} />
                        
                            </>
                      }
                          <div className="relative w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                            <Radio
                          className={`w-8 h-8 text-emerald-400 ${scanning ? 'animate-pulse' : ''}`} />
                        
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                            {scanning ?
                        'Scanning nearby networks...' :
                        `Found ${visibleCount} compatible devices`}
                          </span>
                          {!scanning &&
                      <button
                        onClick={() => {
                          setScanning(true);
                          setVisibleCount(0);
                          setTimeout(() => setScanning(false), 2200);
                          detectedDevices.forEach((_, idx) =>
                          setTimeout(
                            () => setVisibleCount(idx + 1),
                            600 + idx * 500
                          )
                          );
                        }}
                        className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                        
                              <Search className="w-3 h-3" /> Scan again
                            </button>
                      }
                        </div>

                        {detectedDevices.slice(0, visibleCount).map((d) => {
                      const Icon = typeIcons[d.type];
                      const sig = signalLabel(d.signal);
                      return (
                        <motion.button
                          key={d.id}
                          initial={{
                            opacity: 0,
                            y: 10
                          }}
                          animate={{
                            opacity: 1,
                            y: 0
                          }}
                          onClick={() => handleSelect(d)}
                          className="w-full text-left p-4 rounded-lg border bg-slate-950 border-slate-800 hover:border-emerald-500/40 hover:bg-emerald-500/[0.03] transition-all flex items-center gap-4 group">
                          
                              <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 group-hover:text-emerald-400 transition-colors shrink-0">
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-slate-200">
                                    {d.name}
                                  </span>
                                  {d.compatibility === 'full' &&
                              <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                                      <Check className="w-2.5 h-2.5" />{' '}
                                      Compatible
                                    </span>
                              }
                                  {d.compatibility === 'partial' &&
                              <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded">
                                      Partial support
                                    </span>
                              }
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  {d.manufacturer} • Signal{' '}
                                  {sig.label.toLowerCase()}
                                </p>
                              </div>
                              <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                            </motion.button>);

                    })}
                      </div>
                    </motion.div>
                }

                  {/* STEP 2: COMPATIBILITY CHECK */}
                  {step === 2 && selected &&
                <motion.div
                  key="step2"
                  initial={{
                    opacity: 0,
                    x: 20
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  exit={{
                    opacity: 0,
                    x: -20
                  }}
                  transition={{
                    duration: 0.15
                  }}>
                  
                      <div className="mb-6">
                        <h3 className="text-lg font-medium text-slate-100 mb-1">
                          Compatibility check
                        </h3>
                        <p className="text-sm text-slate-400">
                          Beacon verified what this device supports.
                        </p>
                      </div>

                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 mb-4 flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
                          {createElement(typeIcons[selected.type], {
                        className: 'w-6 h-6'
                      })}
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-slate-100">
                            {selected.name}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {selected.manufacturer}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {[
                    {
                      label: 'Live video & two-way audio',
                      ok: true
                    },
                    {
                      label: 'Motion detection with zones',
                      ok: true
                    },
                    {
                      label: 'Cloud recording integration',
                      ok: true
                    },
                    {
                      label: 'Local storage backup',
                      ok: selected.compatibility === 'full'
                    },
                    {
                      label: 'Beacon Recovery Center',
                      ok: true
                    }].
                    map((cap, idx) =>
                    <div
                      key={idx}
                      className="flex items-center gap-3 px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg">
                      
                            {cap.ok ?
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" /> :

                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      }
                            <span className="text-sm text-slate-300 flex-1">
                              {cap.label}
                            </span>
                            {!cap.ok &&
                      <span className="text-xs text-amber-400">
                                Limited
                              </span>
                      }
                          </div>
                    )}
                      </div>
                    </motion.div>
                }

                  {/* STEP 3: CONNECT */}
                  {step === 3 && selected &&
                <motion.div
                  key="step3"
                  initial={{
                    opacity: 0,
                    x: 20
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  exit={{
                    opacity: 0,
                    x: -20
                  }}
                  transition={{
                    duration: 0.15
                  }}>
                  
                      <div className="mb-6">
                        <h3 className="text-lg font-medium text-slate-100 mb-1">
                          Connecting to your home
                        </h3>
                        <p className="text-sm text-slate-400">
                          Beacon is securely handing off your Wi-Fi credentials.
                        </p>
                      </div>

                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 mb-4">
                        <div className="space-y-4">
                          {[
                      {
                        label: 'Establishing Bluetooth pairing',
                        threshold: 33
                      },
                      {
                        label: 'Transferring Wi-Fi credentials',
                        threshold: 66
                      },
                      {
                        label: 'Verifying connection to home network',
                        threshold: 100
                      }].
                      map((stage, idx) => {
                        const done = connectProgress >= stage.threshold;
                        const active =
                        connectProgress >= (
                        idx === 0 ? 0 : [0, 33, 66][idx]) && !done;
                        return (
                          <div
                            key={idx}
                            className="flex items-center gap-3">
                            
                                <div className="shrink-0 w-5 h-5 flex items-center justify-center">
                                  {done ?
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" /> :
                              active ?
                              <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" /> :

                              <div className="w-3.5 h-3.5 rounded-full border border-slate-700" />
                              }
                                </div>
                                <span
                              className={`text-sm ${done ? 'text-slate-300' : active ? 'text-slate-200' : 'text-slate-500'}`}>
                              
                                  {stage.label}
                                </span>
                              </div>);

                      })}
                        </div>

                        <div className="mt-6 pt-5 border-t border-slate-800">
                          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                            <span>Progress</span>
                            <span className="font-mono">
                              {connectProgress}%
                            </span>
                          </div>
                          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                          className="h-full bg-emerald-500"
                          animate={{
                            width: `${connectProgress}%`
                          }}
                          transition={{
                            duration: 0.6
                          }} />
                        
                          </div>
                        </div>
                      </div>

                      {connectProgress === 100 &&
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-lg flex items-center gap-3">
                    
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <p className="text-sm text-emerald-400">
                            Connected. Beacon is ready to validate placement.
                          </p>
                        </motion.div>
                  }
                    </motion.div>
                }

                  {/* STEP 4: PLACEMENT VALIDATION */}
                  {step === 4 && selected &&
                <motion.div
                  key="step4"
                  initial={{
                    opacity: 0,
                    x: 20
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  exit={{
                    opacity: 0,
                    x: -20
                  }}
                  transition={{
                    duration: 0.15
                  }}>
                  
                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-medium text-slate-100">
                            Placement validation
                          </h3>
                          <span className="text-[10px] font-medium px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded uppercase tracking-wider">
                            Beacon Exclusive
                          </span>
                        </div>
                        <p className="text-sm text-slate-400">
                          Testing signal quality and mesh coverage from this
                          location.
                        </p>
                      </div>

                      {!placementTested ?
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 flex flex-col items-center text-center">
                          <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-4" />
                          <p className="text-sm text-slate-300 font-medium">
                            Running placement diagnostics
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Measuring signal, latency, and mesh coverage...
                          </p>
                        </div> :

                  <motion.div
                    initial={{
                      opacity: 0
                    }}
                    animate={{
                      opacity: 1
                    }}
                    className="space-y-4">
                    
                          {/* Verdict */}
                          <div className="bg-amber-500/[0.05] border border-amber-500/20 rounded-xl p-5">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                                <AlertTriangle className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-amber-400">
                                  Signal is acceptable, but could be better
                                </h4>
                                <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                                  Current signal is{' '}
                                  <span className="text-slate-200 font-medium">
                                    -72 dBm (Weak)
                                  </span>
                                  . Moving 6–10 feet closer to{' '}
                                  <span className="text-slate-200 font-medium">
                                    Mesh Node Upstairs
                                  </span>{' '}
                                  would improve reliability and reduce dropouts.
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Measurements */}
                          <div className="grid grid-cols-3 gap-3">
                            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                                <Signal className="w-3 h-3" /> Signal
                              </div>
                              <div className="text-sm font-medium text-amber-400">
                                Weak
                              </div>
                              <div className="text-[10px] text-slate-600 font-mono mt-0.5">
                                -72 dBm
                              </div>
                            </div>
                            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                                <Zap className="w-3 h-3" /> Latency
                              </div>
                              <div className="text-sm font-medium text-emerald-400">
                                Good
                              </div>
                              <div className="text-[10px] text-slate-600 font-mono mt-0.5">
                                42 ms
                              </div>
                            </div>
                            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                                <Wifi className="w-3 h-3" /> Coverage
                              </div>
                              <div className="text-sm font-medium text-amber-400">
                                Medium
                              </div>
                              <div className="text-[10px] text-slate-600 font-mono mt-0.5">
                                2 nodes
                              </div>
                            </div>
                          </div>

                          {/* Recommendation */}
                          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                              <MapPin className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-slate-200">
                                Suggested room:{' '}
                                <span className="text-emerald-400">
                                  Front Yard
                                </span>
                              </p>
                              <p className="text-xs text-slate-500 mt-1">
                                Based on signal pattern matching nearby devices.
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <button className="flex-1 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors">
                              Re-test placement
                            </button>
                          </div>
                        </motion.div>
                  }
                    </motion.div>
                }

                  {/* STEP 5: CONFIGURE */}
                  {step === 5 && selected &&
                <motion.div
                  key="step5"
                  initial={{
                    opacity: 0,
                    x: 20
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  exit={{
                    opacity: 0,
                    x: -20
                  }}
                  transition={{
                    duration: 0.15
                  }}
                  className="space-y-5">
                  
                      <div>
                        <h3 className="text-lg font-medium text-slate-100 mb-1">
                          Finish setup
                        </h3>
                        <p className="text-sm text-slate-400">
                          A few last details — you can change these later.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                            Device Name
                          </label>
                          <input
                        type="text"
                        value={deviceName}
                        onChange={(e) => setDeviceName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all" />
                      
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                            Room
                          </label>
                          <select
                        value={room}
                        onChange={(e) => setRoom(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50">
                        
                            <option>Front Yard ✨ Recommended</option>
                            <option>Living Room</option>
                            <option>Kitchen</option>
                            <option>Garage</option>
                            <option>Backyard</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                            Who can access
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                          onClick={() => setAccessLevel('all')}
                          className={`p-3 rounded-lg border text-left transition-all ${accessLevel === 'all' ? 'bg-emerald-500/5 border-emerald-500/40' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}>
                          
                              <Users
                            className={`w-4 h-4 mb-1.5 ${accessLevel === 'all' ? 'text-emerald-400' : 'text-slate-500'}`} />
                          
                              <div
                            className={`text-sm font-medium ${accessLevel === 'all' ? 'text-emerald-400' : 'text-slate-200'}`}>
                            
                                Everyone
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                All household members
                              </div>
                            </button>
                            <button
                          onClick={() => setAccessLevel('admins')}
                          className={`p-3 rounded-lg border text-left transition-all ${accessLevel === 'admins' ? 'bg-emerald-500/5 border-emerald-500/40' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}>
                          
                              <Shield
                            className={`w-4 h-4 mb-1.5 ${accessLevel === 'admins' ? 'text-emerald-400' : 'text-slate-500'}`} />
                          
                              <div
                            className={`text-sm font-medium ${accessLevel === 'admins' ? 'text-emerald-400' : 'text-slate-200'}`}>
                            
                                Admins only
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                Restrict to admins
                              </div>
                            </button>
                          </div>
                        </div>

                        {/* Smart Suggestions */}
                        <div className="pt-2">
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                              Smart suggestions
                            </span>
                          </div>
                          <div className="space-y-2">
                            <button
                          onClick={() => setEnableMotion(!enableMotion)}
                          className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors flex items-center justify-between text-left">
                          
                              <div className="flex items-center gap-3">
                                <Bell className="w-4 h-4 text-slate-400" />
                                <div>
                                  <div className="text-sm text-slate-200">
                                    Motion alerts
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    Notify when motion is detected
                                  </div>
                                </div>
                              </div>
                              <div
                            className={`w-9 h-5 rounded-full relative transition-colors ${enableMotion ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                            
                                <div
                              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${enableMotion ? 'left-[18px]' : 'left-0.5'}`} />
                            
                              </div>
                            </button>
                            <button
                          onClick={() =>
                          setEnableAutomation(!enableAutomation)
                          }
                          className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors flex items-center justify-between text-left">
                          
                              <div className="flex items-center gap-3">
                                <Zap className="w-4 h-4 text-slate-400" />
                                <div>
                                  <div className="text-sm text-slate-200">
                                    Add to "Away" routine
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    Start recording when home is armed
                                  </div>
                                </div>
                              </div>
                              <div
                            className={`w-9 h-5 rounded-full relative transition-colors ${enableAutomation ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                            
                                <div
                              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${enableAutomation ? 'left-[18px]' : 'left-0.5'}`} />
                            
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                }
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between shrink-0">
                {step > 1 && step < 6 ?
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1.5">
                
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button> :

              <button
                onClick={handleClose}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors">
                
                    Cancel
                  </button>
              }

                {step === 1 ? null : step === 3 && connectProgress < 100 ?
              <div className="text-xs text-slate-500 flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin" /> Connecting...
                  </div> :
              step === 4 && !placementTested ?
              <div className="text-xs text-slate-500 flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin" /> Testing...
                  </div> :
              step < 5 ?
              <button
                onClick={() => setStep(step + 1)}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                
                    Continue <ChevronRight className="w-4 h-4" />
                  </button> :

              <button
                onClick={handleClose}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                
                    <Check className="w-4 h-4" /> Finish Setup
                  </button>
              }
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}