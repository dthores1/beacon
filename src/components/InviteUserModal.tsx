import React, { useState, Component } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Mail,
  ShieldCheck,
  Users,
  Eye,
  Lock,
  Check,
  ChevronRight,
  ChevronLeft,
  Send } from
'lucide-react';
import type { AccessLevel } from '../data/sharedUsers';
interface InviteUserModalProps {
  open: boolean;
  onClose: () => void;
}
const accessOptions: {
  value: AccessLevel;
  label: string;
  description: string;
  icon: ComponentType<{
    className?: string;
  }>;
}[] = [
{
  value: 'admin',
  label: 'Admin',
  description: 'Full control of all devices, settings, and member access.',
  icon: ShieldCheck
},
{
  value: 'member',
  label: 'Member',
  description:
  'Use devices and view activity. Cannot change household settings.',
  icon: Users
},
{
  value: 'guest',
  label: 'Guest',
  description: 'Limited, time-bound access to specific devices you choose.',
  icon: Eye
}];

export function InviteUserModal({ open, onClose }: InviteUserModalProps) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [accessLevel, setAccessLevel] = useState<AccessLevel>('member');
  const [permissions, setPermissions] = useState({
    cameras: true,
    locks: false,
    speakers: true,
    settings: false
  });
  const reset = () => {
    setStep(1);
    setEmail('');
    setName('');
    setAccessLevel('member');
    setPermissions({
      cameras: true,
      locks: false,
      speakers: true,
      settings: false
    });
  };
  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };
  const canProceed1 = email.length > 3 && name.length > 0;
  return (
    <AnimatePresence>
      {open &&
      <>
          {/* Backdrop */}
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
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
        

          {/* Modal */}
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.96,
            y: 20
          }}
          transition={{
            duration: 0.2,
            ease: 'easeOut'
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg pointer-events-auto shadow-2xl shadow-black/50">
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-medium text-slate-100">
                    Invite to your home
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Step {step} of 3
                  </p>
                </div>
                <button
                onClick={handleClose}
                className="p-1.5 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors">
                
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress */}
              <div className="px-6 pt-4">
                <div className="flex gap-1.5">
                  {[1, 2, 3].map((s) =>
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? 'bg-emerald-500' : 'bg-slate-800'}`} />

                )}
                </div>
              </div>

              {/* Step Content */}
              <div className="px-6 py-6 min-h-[320px]">
                <AnimatePresence mode="wait">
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
                  }}
                  className="space-y-5">
                  
                      <div>
                        <h3 className="text-lg font-medium text-slate-100 mb-1">
                          Who are you inviting?
                        </h3>
                        <p className="text-sm text-slate-400">
                          They'll get an email invitation to join your home.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                            Name
                          </label>
                          <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Sarah Chen"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all" />
                      
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                            <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="sarah@example.com"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all" />
                        
                          </div>
                        </div>
                      </div>
                    </motion.div>
                }

                  {step === 2 &&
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
                  }}
                  className="space-y-5">
                  
                      <div>
                        <h3 className="text-lg font-medium text-slate-100 mb-1">
                          Choose access level
                        </h3>
                        <p className="text-sm text-slate-400">
                          You can fine-tune permissions in the next step.
                        </p>
                      </div>

                      <div className="space-y-2">
                        {accessOptions.map((opt) => {
                      const Icon = opt.icon;
                      const selected = accessLevel === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => setAccessLevel(opt.value)}
                          className={`w-full text-left p-4 rounded-lg border transition-all flex gap-3 items-start ${selected ? 'bg-emerald-500/5 border-emerald-500/40' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}>
                          
                              <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${selected ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                            
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <span
                                className={`text-sm font-medium ${selected ? 'text-emerald-400' : 'text-slate-200'}`}>
                                
                                    {opt.label}
                                  </span>
                                  {selected &&
                              <Check className="w-4 h-4 text-emerald-400" />
                              }
                                </div>
                                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                  {opt.description}
                                </p>
                              </div>
                            </button>);

                    })}
                      </div>
                    </motion.div>
                }

                  {step === 3 &&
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
                  }}
                  className="space-y-5">
                  
                      <div>
                        <h3 className="text-lg font-medium text-slate-100 mb-1">
                          Device permissions
                        </h3>
                        <p className="text-sm text-slate-400">
                          Choose what {name || 'this person'} can access.
                        </p>
                      </div>

                      <div className="space-y-2">
                        {[
                    {
                      key: 'cameras',
                      label: 'Cameras & Doorbells',
                      desc: 'View live feeds and recorded clips'
                    },
                    {
                      key: 'locks',
                      label: 'Smart Locks',
                      desc: 'Lock, unlock, and manage entry codes'
                    },
                    {
                      key: 'speakers',
                      label: 'Speakers & TVs',
                      desc: 'Control media playback and volume'
                    },
                    {
                      key: 'settings',
                      label: 'Household Settings',
                      desc: 'Manage automations and Wi-Fi'
                    }].
                    map((p) => {
                      const isOn =
                      permissions[p.key as keyof typeof permissions];
                      return (
                        <button
                          key={p.key}
                          onClick={() =>
                          setPermissions({
                            ...permissions,
                            [p.key]: !isOn
                          })
                          }
                          className="w-full flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors text-left">
                          
                              <div>
                                <div className="text-sm font-medium text-slate-200">
                                  {p.label}
                                </div>
                                <div className="text-xs text-slate-500 mt-0.5">
                                  {p.desc}
                                </div>
                              </div>
                              <div
                            className={`w-10 h-6 rounded-full relative transition-colors shrink-0 ml-4 ${isOn ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                            
                                <div
                              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${isOn ? 'left-[18px]' : 'left-0.5'}`} />
                            
                              </div>
                            </button>);

                    })}
                      </div>
                    </motion.div>
                }
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between">
                {step > 1 ?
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

                {step < 3 ?
              <button
                onClick={() => setStep(step + 1)}
                disabled={step === 1 && !canProceed1}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                
                    Continue <ChevronRight className="w-4 h-4" />
                  </button> :

              <button
                onClick={handleClose}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                
                    <Send className="w-3.5 h-3.5" /> Send Invitation
                  </button>
              }
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}