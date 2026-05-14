import React, { useState } from 'react';
// 1. ADDED useOutlet to the import
import { NavLink, useLocation, useOutlet } from 'react-router-dom'; 
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, FolderKanban, Mail, User, BarChart, Settings, Menu, X, ArrowUpRight } from 'lucide-react';

// Imports mapped to the folder structure
import { StarBackground } from './layout/StarBackground';

export default function AdminDashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const location = useLocation(); 
  // 2. GET THE FROZEN OUTLET SNAPSHOT
  const currentOutlet = useOutlet(); 

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Projects', icon: FolderKanban, path: '/admin/projects' },
    { name: 'Messages', icon: Mail, badge: 3, path: '/admin/messages' },
    { name: 'Profile', icon: User, path: '/admin/profile' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-[#0A0B10] text-white overflow-hidden font-sans">
      <StarBackground />
      
      {/* Mobile Header */}
      <div className="lg:hidden absolute top-0 left-0 right-0 h-16 border-b border-white/5 bg-[#0A0B10]/80 backdrop-blur-md z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00E5FF] to-blue-600 rounded-lg flex items-center justify-center font-bold text-black">A</div>
          <span className="font-bold tracking-widest text-sm">AXIOM</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40 w-80 bg-[#0A0B10] lg:bg-transparent border-r border-white/5 flex flex-col transition-transform duration-300
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8 hidden lg:flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-gradient-to-br from-[#00E5FF] to-blue-600 rounded-xl flex items-center justify-center font-logo font-extrabold text-black text-2xl shadow-[0_0_15px_rgba(0,229,255,0.3)]">
            O
          </div>
          <span className="font-logo tracking-widest text-3xl font-bold">Only1Sola</span>
        </div>

        <nav className="flex-1 px-4 py-8 lg:py-0 space-y-2 mt-16 lg:mt-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/admin'} 
                className={({ isActive }) => `
                  w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive ? 'bg-[#14151C] text-[#00E5FF]' : 'text-gray-400 hover:text-white hover:bg-white/5'}
                `}
                onClick={() => setMobileMenuOpen(false)}
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon size={20} className={isActive ? "text-[#00E5FF]" : "text-gray-500 group-hover:text-gray-300"} />
                      <span className="font-medium text-sm">{item.name}</span>
                    </div>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 mt-auto mb-2">
          <button className="w-full flex items-center cursor-pointer justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            View Site <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto relative pt-20 lg:pt-0">
        <div className="max-w-9xl mx-auto p-6 lg:p-10 min-h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              {/* 3. REPLACED <Outlet /> WITH THE FROZEN SNAPSHOT */}
              {currentOutlet}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #2A2D3A; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3A3D4A; }
      `}} />
    </div>
  );
}