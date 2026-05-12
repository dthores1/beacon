import React, { useEffect, useState, useRef } from 'react';
import { Outlet, NavLink, useLocation, Link } from 'react-router-dom';
import {
  Activity,
  Shield,
  Home,
  Search,
  Bell,
  User,
  ServerCrash,
  AlertCircle,
  BatteryWarning,
  ShieldAlert,
  CheckCircle2,
  Menu,
  X } from
'lucide-react';
import { LighthouseLogo } from './LighthouseLogo';
interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  severity: 'critical' | 'warning' | 'info';
  link: string;
}
const notifications: NotificationItem[] = [
{
  id: 'n1',
  title: 'Mesh Node Upstairs offline',
  description: '3 dependent devices are unreachable.',
  severity: 'critical',
  time: '4m',
  link: '/recovery'
},
{
  id: 'n2',
  title: 'Front Door Camera offline',
  description: 'Battery critical at 12%.',
  severity: 'critical',
  time: '4m',
  link: '/devices/d1'
},
{
  id: 'n3',
  title: 'New login detected',
  description: 'Chrome on Windows from San Jose, CA.',
  severity: 'warning',
  time: '22m',
  link: '/trust'
},
{
  id: 'n4',
  title: 'Backyard Camera signal weak',
  description: 'Signal dropped to -78 dBm.',
  severity: 'warning',
  time: '1h',
  link: '/devices/d10'
},
{
  id: 'n5',
  title: 'Firmware update available',
  description: '2 devices have pending updates.',
  severity: 'info',
  time: '3h',
  link: '/devices'
}];

export function Layout() {
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  // Close drawers on route change
  useEffect(() => {
    setMobileNavOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);
  // Click outside for notifications
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
      notifRef.current &&
      !notifRef.current.contains(event.target as Node))
      {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const navItems = [
  {
    path: '/',
    label: 'Overview',
    icon: Activity
  },
  {
    path: '/security',
    label: 'Security',
    icon: Shield
  },
  {
    path: '/devices',
    label: 'Device Management',
    icon: Home
  },
  {
    path: '/recovery',
    label: 'Recovery',
    icon: ServerCrash
  },
  {
    path: '/trust',
    label: 'Sharing & Access',
    icon: ShieldAlert
  }];

  const severityStyles = {
    critical: {
      dot: 'bg-rose-500',
      icon: AlertCircle,
      iconColor: 'text-rose-500'
    },
    warning: {
      dot: 'bg-amber-500',
      icon: BatteryWarning,
      iconColor: 'text-amber-500'
    },
    info: {
      dot: 'bg-sky-500',
      icon: CheckCircle2,
      iconColor: 'text-sky-500'
    }
  };
  const unreadCount = notifications.filter(
    (n) => n.severity === 'critical' || n.severity === 'warning'
  ).length;
  // Reusable sidebar content
  const sidebarContent =
  <>
      <div className="h-16 flex items-center px-6 border-b border-slate-800 justify-between">
        <div className="flex items-center gap-2.5 text-emerald-400">
          <LighthouseLogo className="w-9 h-9" />
          <span className="font-semibold text-lg tracking-tight text-slate-100">
            Beacon
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500 border border-slate-700 rounded px-1.5 py-0.5 ml-0.5">
            Portfolio Demo
          </span>
        </div>
        <button
        onClick={() => setMobileNavOpen(false)}
        className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
        aria-label="Close menu">
        
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
        location.pathname === item.path ||
        item.path !== '/' && location.pathname.startsWith(item.path);
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-slate-800/50 text-emerald-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'}`}>
            
              <Icon
              className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
            
              {item.label}
            </NavLink>);

      })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 border border-slate-700 shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-medium text-slate-200 truncate">
              Alex's Home
            </span>
            <span className="text-xs text-slate-500">Admin</span>
          </div>
        </div>
      </div>
    </>;

  return (
    <div className="flex h-screen bg-slate-950 text-slate-300 font-sans selection:bg-emerald-500/30">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-slate-800 bg-slate-950 flex-col shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen &&
      <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setMobileNavOpen(false)} />
        
          {/* Drawer */}
          <aside className="relative w-72 max-w-[80vw] border-r border-slate-800 bg-slate-950 flex flex-col animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </aside>
        </div>
      }

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* Hamburger */}
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors shrink-0"
              aria-label="Open menu">
              
              <Menu className="w-5 h-5" />
            </button>

            {/* Mobile logo (visible when sidebar is hidden) */}
            <div className="lg:hidden flex items-center gap-2 text-emerald-400 min-w-0">
              <LighthouseLogo className="w-7 h-7 shrink-0" />
              <span className="font-semibold text-base tracking-tight text-slate-100">
                Beacon
              </span>
              <span className="hidden sm:inline-block text-[10px] font-medium uppercase tracking-wider text-slate-500 border border-slate-700 rounded px-1.5 py-0.5">
                Demo
              </span>
            </div>

            {/* Desktop section: page label + sync */}
            <div className="hidden lg:flex items-center gap-4 min-w-0">
              <h1 className="text-sm font-medium text-slate-400 truncate">
                {navItems.find((i) => i.path === location.pathname)?.label ||
                'Beacon'}
              </h1>
              <div className="h-4 w-px bg-slate-800 shrink-0"></div>
              <div className="flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                Last sync: 12s ago
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search — hidden on mobile, search icon button instead */}
            <div className="hidden md:block relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search devices, rooms..."
                className="bg-slate-900 border border-slate-800 rounded-md pl-9 pr-4 py-1.5 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 w-48 lg:w-64 transition-all" />
              
            </div>
            <button className="md:hidden p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-md transition-colors">
              <Search className="w-4 h-4" />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className={`relative p-2 rounded-md transition-colors ${notifOpen ? 'bg-slate-800 text-slate-200' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
                aria-label="Notifications">
                
                <Bell className="w-4 h-4" />
                {unreadCount > 0 &&
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-rose-500 rounded-full border border-slate-950 flex items-center justify-center">
                    <span className="text-[10px] font-semibold text-white leading-none">
                      {unreadCount}
                    </span>
                  </span>
                }
              </button>

              {notifOpen &&
              <div className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] sm:w-96 max-w-96 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl shadow-black/50 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-slate-200">
                        Notifications
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {unreadCount} need attention
                      </p>
                    </div>
                    <button className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                      Mark all read
                    </button>
                  </div>

                  <div className="max-h-[60vh] sm:max-h-[420px] overflow-y-auto">
                    {notifications.map((notif) => {
                    const style = severityStyles[notif.severity];
                    const Icon = style.icon;
                    return (
                      <Link
                        key={notif.id}
                        to={notif.link}
                        onClick={() => setNotifOpen(false)}
                        className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-800/50 transition-colors border-b border-slate-800/50 last:border-b-0">
                        
                          <div className={`mt-0.5 ${style.iconColor}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-medium text-slate-200 truncate">
                                {notif.title}
                              </h4>
                              <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                                {notif.time}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                              {notif.description}
                            </p>
                          </div>
                        </Link>);

                  })}
                  </div>

                  <Link
                  to="/recovery"
                  onClick={() => setNotifOpen(false)}
                  className="block px-5 py-3 text-center text-xs font-medium text-emerald-400 hover:text-emerald-300 border-t border-slate-800 hover:bg-slate-800/30 transition-colors">
                  
                    Go to Recovery Center →
                  </Link>
                </div>
              }
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>);

}