import React, { useState, Children } from 'react';
import { mockDevices } from '../data/mock';
import {
  AlertTriangle,
  Network,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Router,
  Video,
  Tv,
  Speaker,
  ChevronDown,
  Sparkles,
  Clock,
  Zap,
  ArrowRight,
  History,
  ShieldCheck } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface RecoveryStep {
  id: string;
  title: string;
  description: string;
  detail: string;
  estimatedSeconds: number;
}
const recoveryPlan: RecoveryStep[] = [
{
  id: 'step1',
  title: 'Restore Mesh Node Upstairs',
  description: 'Root cause — bringing parent infrastructure back online.',
  detail: 'Power-cycling node and re-establishing backhaul to main router.',
  estimatedSeconds: 60
},
{
  id: 'step2',
  title: 'Reconnect 3 dependent devices',
  description: 'Hallway Camera, Bedroom TV, and Office Speaker.',
  detail: 'Sequential reconnection with retry on transient failures.',
  estimatedSeconds: 90
},
{
  id: 'step3',
  title: 'Verify signal quality',
  description: 'Confirm each device has stable -65 dBm or better.',
  detail: 'Running 30-second signal stability check.',
  estimatedSeconds: 30
},
{
  id: 'step4',
  title: 'Confirm automations',
  description: 'Test that all dependent automations resume cleanly.',
  detail: 'Validating Goodnight, Morning, and Away routines.',
  estimatedSeconds: 20
}];

type StepStatus = 'pending' | 'running' | 'success' | 'warning';
export function Recovery() {
  const [isRecovering, setIsRecovering] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [showTechnical, setShowTechnical] = useState(false);
  const [activityLog, setActivityLog] = useState<
    {
      time: string;
      message: string;
      type: 'info' | 'success' | 'warning';
    }[]>(
    []);
  const offlineParent = mockDevices.find((d) => d.id === 'd6')!;
  const affectedChildren = mockDevices.filter((d) => d.parentId === 'd6');
  const stepStatus = (idx: number): StepStatus => {
    if (activeStep === 99) return idx === 3 ? 'warning' : 'success';
    if (activeStep > idx) return idx === 1 ? 'warning' : 'success';
    if (activeStep === idx) return 'running';
    return 'pending';
  };
  const addLog = (
  message: string,
  type: 'info' | 'success' | 'warning' = 'info') =>
  {
    setActivityLog((prev) => [
    ...prev,
    {
      time: new Date().toLocaleTimeString('en-US', {
        hour12: false
      }),
      message,
      type
    }]
    );
  };
  const startRecovery = () => {
    setIsRecovering(true);
    setActiveStep(0);
    setActivityLog([]);
    addLog('Recovery initiated — applying plan', 'info');
    const timeline = [
    {
      delay: 800,
      action: () => addLog('Power-cycling Mesh Node Upstairs...', 'info')
    },
    {
      delay: 2000,
      action: () =>
      addLog('Mesh Node Upstairs online — backhaul restored', 'success')
    },
    {
      delay: 2400,
      action: () => {
        setActiveStep(1);
        addLog('Reconnecting Hallway Camera...', 'info');
      }
    },
    {
      delay: 3400,
      action: () => addLog('Hallway Camera reconnected (1.2s)', 'success')
    },
    {
      delay: 3800,
      action: () => addLog('Reconnecting Bedroom TV...', 'info')
    },
    {
      delay: 5200,
      action: () => addLog('Bedroom TV reconnected (1.8s)', 'success')
    },
    {
      delay: 5600,
      action: () => addLog('Reconnecting Office Speaker...', 'info')
    },
    {
      delay: 6800,
      action: () =>
      addLog('Office Speaker failed first attempt, retrying...', 'warning')
    },
    {
      delay: 7800,
      action: () => addLog('Office Speaker reconnected on retry', 'success')
    },
    {
      delay: 8200,
      action: () => {
        setActiveStep(2);
        addLog('Running signal stability checks...', 'info');
      }
    },
    {
      delay: 9800,
      action: () =>
      addLog('All devices stable at -65 dBm or better', 'success')
    },
    {
      delay: 10200,
      action: () => {
        setActiveStep(3);
        addLog('Validating automations...', 'info');
      }
    },
    {
      delay: 11200,
      action: () => addLog('Goodnight routine — OK', 'success')
    },
    {
      delay: 11600,
      action: () => addLog('Morning routine — OK', 'success')
    },
    {
      delay: 12000,
      action: () =>
      addLog('Away routine — needs review (1 device unstable)', 'warning')
    },
    {
      delay: 12400,
      action: () => {
        setActiveStep(99);
        addLog('Recovery complete — 1 item needs attention', 'warning');
      }
    }];

    timeline.forEach(({ delay, action }) => setTimeout(action, delay));
  };
  const reset = () => {
    setIsRecovering(false);
    setActiveStep(-1);
    setActivityLog([]);
  };
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      {/* Incident Header */}
      <div className="bg-gradient-to-br from-rose-500/[0.08] via-slate-900 to-slate-900 border border-rose-500/20 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="relative">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold uppercase tracking-wider bg-rose-500/15 text-rose-400 border border-rose-500/30">
                  <AlertTriangle className="w-3 h-3" /> Active Incident
                </span>
                <span className="text-xs text-slate-500">
                  Detected 4 min ago
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-slate-100 tracking-tight mb-2">
                Likely mesh node failure
              </h1>
              <p className="text-slate-400 max-w-2xl leading-relaxed text-sm sm:text-base">
                Beacon detected that{' '}
                <span className="text-slate-200 font-medium">
                  Mesh Node Upstairs
                </span>{' '}
                dropped offline, causing{' '}
                <span className="text-slate-200 font-medium">
                  3 dependent devices
                </span>{' '}
                to lose connection.
              </p>
            </div>

            {!isRecovering ?
            <button
              onClick={startRecovery}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 shrink-0 w-full md:w-auto">
              
                <Sparkles className="w-4 h-4" />
                Start Guided Recovery
              </button> :
            activeStep === 99 ?
            <button
              onClick={reset}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-5 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shrink-0 w-full md:w-auto">
              
                <RefreshCw className="w-4 h-4" /> Run Again
              </button> :

            <div className="flex items-center justify-center gap-2 px-5 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 font-medium shrink-0 w-full md:w-auto">
                <Loader2 className="w-4 h-4 animate-spin" /> Recovering...
              </div>
            }
          </div>

          {/* Incident Meta */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-6 border-t border-slate-800/50">
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">
                Severity
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                <span className="text-sm font-medium text-amber-400">
                  Moderate
                </span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">
                Affected
              </div>
              <div className="text-sm font-medium text-slate-200">
                4 devices, 1 room
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3" /> Recovery confidence
              </div>
              <div className="text-sm font-medium text-emerald-400">
                High — 94%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Clock className="w-3 h-3" /> Estimated time
              </div>
              <div className="text-sm font-medium text-slate-200">
                3–5 minutes
              </div>
            </div>
          </div>

          {/* Recommendation */}
          {!isRecovering &&
          <div className="mt-6 p-4 bg-slate-900/80 border border-slate-800 rounded-xl flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-200">
                  Recommended next step
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  Run guided recovery to restore the mesh node and dependent
                  devices in the correct order. Beacon will retry transient
                  failures automatically.
                </p>
              </div>
            </div>
          }
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Recovery Plan */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-slate-200">
              Recovery Plan
            </h2>
            {isRecovering && activeStep < 99 &&
            <span className="text-xs text-slate-500">
                Step {Math.min(activeStep + 1, 4)} of 4
              </span>
            }
          </div>

          <div className="space-y-3">
            {recoveryPlan.map((step, idx) => {
              const status = stepStatus(idx);
              return (
                <motion.div
                  key={step.id}
                  initial={false}
                  animate={{
                    opacity: status === 'pending' && !isRecovering ? 0.6 : 1,
                    scale: status === 'running' ? 1.005 : 1
                  }}
                  className={`bg-slate-900 border rounded-xl p-5 transition-colors ${status === 'running' ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/5' : status === 'success' ? 'border-emerald-500/20' : status === 'warning' ? 'border-amber-500/30' : 'border-slate-800'}`}>
                  
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center border shrink-0 mt-0.5 ${status === 'running' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : status === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : status === 'warning' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
                      
                      {status === 'running' ?
                      <Loader2 className="w-4 h-4 animate-spin" /> :
                      status === 'success' ?
                      <CheckCircle2 className="w-5 h-5" /> :
                      status === 'warning' ?
                      <AlertTriangle className="w-4 h-4" /> :

                      <span className="text-sm font-semibold">{idx + 1}</span>
                      }
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className={`text-sm font-medium ${status === 'running' ? 'text-emerald-400' : status === 'warning' ? 'text-amber-400' : 'text-slate-200'}`}>
                          
                          {step.title}
                        </h3>
                        <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                          ~{step.estimatedSeconds}s
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mt-1">
                        {step.description}
                      </p>

                      <AnimatePresence>
                        {status === 'running' &&
                        <motion.p
                          initial={{
                            opacity: 0,
                            height: 0
                          }}
                          animate={{
                            opacity: 1,
                            height: 'auto'
                          }}
                          exit={{
                            opacity: 0,
                            height: 0
                          }}
                          className="text-xs text-emerald-400/80 mt-2 italic">
                          
                            {step.detail}
                          </motion.p>
                        }
                        {status === 'warning' && idx === 1 &&
                        <motion.p
                          initial={{
                            opacity: 0
                          }}
                          animate={{
                            opacity: 1
                          }}
                          className="text-xs text-amber-400/90 mt-2">
                          
                            Completed with 1 retry — Office Speaker needed
                            re-authentication.
                          </motion.p>
                        }
                        {status === 'warning' && idx === 3 &&
                        <motion.div
                          initial={{
                            opacity: 0
                          }}
                          animate={{
                            opacity: 1
                          }}
                          className="text-xs text-amber-400/90 mt-2 flex items-center gap-2">
                          
                            <span>
                              Away routine references 1 device that's still
                              unstable.
                            </span>
                            <button className="text-amber-400 hover:text-amber-300 font-medium underline underline-offset-2">
                              Review →
                            </button>
                          </motion.div>
                        }
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>);

            })}
          </div>

          {/* Summary */}
          <AnimatePresence>
            {activeStep === 99 &&
            <motion.div
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="mt-6 p-5 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
              
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-emerald-400 font-medium">
                      Recovery complete
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      4 of 4 devices reconnected. 1 automation needs review.
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs">
                      <span className="text-slate-400">
                        <span className="text-emerald-400 font-medium">
                          3 recovered
                        </span>{' '}
                        cleanly
                      </span>
                      <span className="text-slate-400">
                        <span className="text-amber-400 font-medium">
                          1 recovered
                        </span>{' '}
                        after retry
                      </span>
                      <span className="text-slate-400">
                        Total time:{' '}
                        <span className="text-slate-200 font-medium">
                          2m 12s
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>

        {/* Activity Log */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-medium text-slate-200 mb-4">Activity</h2>
          <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden font-mono text-xs">
            {!isRecovering && activityLog.length === 0 ?
            <div className="p-6 text-center text-slate-600 font-sans text-sm">
                Activity will stream here once recovery starts.
              </div> :

            <div className="max-h-[480px] overflow-y-auto p-4 space-y-2">
                <AnimatePresence initial={false}>
                  {activityLog.map((log, idx) =>
                <motion.div
                  key={idx}
                  initial={{
                    opacity: 0,
                    x: -10
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  className="flex items-start gap-3 leading-relaxed">
                  
                      <span className="text-slate-600 shrink-0">
                        {log.time}
                      </span>
                      <span
                    className={
                    log.type === 'success' ?
                    'text-emerald-400' :
                    log.type === 'warning' ?
                    'text-amber-400' :
                    'text-slate-300'
                    }>
                    
                        {log.message}
                      </span>
                    </motion.div>
                )}
                </AnimatePresence>
              </div>
            }
          </div>
        </div>
      </div>

      {/* Technical Details (Collapsible) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <button
          onClick={() => setShowTechnical(!showTechnical)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
          
          <div className="flex items-center gap-3">
            <Network className="w-4 h-4 text-slate-400" />
            <div className="text-left">
              <h3 className="text-sm font-medium text-slate-200">
                Technical details
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Dependency graph and diagnostic data
              </p>
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform ${showTechnical ? 'rotate-180' : ''}`} />
          
        </button>

        <AnimatePresence>
          {showTechnical &&
          <motion.div
            initial={{
              height: 0,
              opacity: 0
            }}
            animate={{
              height: 'auto',
              opacity: 1
            }}
            exit={{
              height: 0,
              opacity: 0
            }}
            transition={{
              duration: 0.2
            }}
            className="overflow-hidden">
            
              <div className="px-6 py-6 border-t border-slate-800">
                <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">
                  Dependency Graph
                </h4>
                <div className="pl-2">
                  <div className="flex items-start gap-4 relative">
                    <div className="absolute left-5 top-8 bottom-[-20px] w-px bg-slate-800"></div>
                    <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 z-10 border ${activeStep > 0 || activeStep === 99 ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/20 border-rose-500/30 text-rose-400'}`}>
                    
                      <Router className="w-5 h-5" />
                    </div>
                    <div className="pt-2">
                      <h3 className="text-sm font-medium text-slate-200">
                        {offlineParent.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Core Infrastructure • {offlineParent.room}
                      </p>
                    </div>
                  </div>

                  <div className="pl-12 pt-6 space-y-6">
                    {affectedChildren.map((child) => {
                    const childIdx = affectedChildren.findIndex(
                      (c) => c.id === child.id
                    );
                    const isRecovered = activeStep > 1 || activeStep === 99;
                    return (
                      <div
                        key={child.id}
                        className="flex items-start gap-4 relative">
                        
                          <div className="absolute -left-7 top-5 w-6 h-px bg-slate-800"></div>
                          <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-colors duration-500 ${isRecovered ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                          
                            {child.type === 'camera' ?
                          <Video className="w-4 h-4" /> :
                          child.type === 'tv' ?
                          <Tv className="w-4 h-4" /> :

                          <Speaker className="w-4 h-4" />
                          }
                          </div>
                          <div className="pt-2">
                            <h3 className="text-sm font-medium text-slate-200">
                              {child.name}
                            </h3>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Depends on {offlineParent.name} • {child.room}
                            </p>
                          </div>
                        </div>);

                  })}
                  </div>
                </div>
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>

      {/* History */}
      <div>
        <h2 className="text-lg font-medium text-slate-200 mb-4 flex items-center gap-2">
          <History className="w-5 h-5 text-slate-400" /> Past Recoveries
        </h2>
        <div className="bg-slate-900 border border-slate-800 rounded-xl divide-y divide-slate-800/50">
          {[
          {
            date: 'Yesterday, 9:42 PM',
            title: 'ISP technician visit — network reset',
            devices: 14,
            status: 'success',
            duration: '4m 18s'
          },
          {
            date: 'Mar 12, 2:15 AM',
            title: 'Router firmware update',
            devices: 6,
            status: 'success',
            duration: '1m 47s'
          },
          {
            date: 'Mar 8, 6:30 PM',
            title: 'Power outage recovery',
            devices: 18,
            status: 'partial',
            duration: '8m 02s'
          }].
          map((item, idx) =>
          <div
            key={idx}
            className="px-5 py-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors cursor-pointer">
            
              <div className="flex items-center gap-4">
                <div
                className={`w-8 h-8 rounded-md flex items-center justify-center ${item.status === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                
                  {item.status === 'success' ?
                <CheckCircle2 className="w-4 h-4" /> :

                <AlertTriangle className="w-4 h-4" />
                }
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-200">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.date} • {item.devices} devices • {item.duration}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600" />
            </div>
          )}
        </div>
      </div>
    </div>);

}