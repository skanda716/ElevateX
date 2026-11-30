import React from 'react';
import {
  ShieldCheck,
  Bell,
  Sparkles,
  Plus,
  Search,
  Dna,
  Users,
  Briefcase,
  Building2,
  ChevronDown
} from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  onOpenCapture: () => void;
  onOpenCopilot: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  unreadAlertsCount: number;
  onToggleAlerts: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onChangeRole,
  onOpenCapture,
  onOpenCopilot,
  searchTerm,
  setSearchTerm,
  unreadAlertsCount,
  onToggleAlerts
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-slate-950 shadow-lg shadow-teal-500/20">
            <Dna className="w-6 h-6 animate-pulse" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full border-2 border-slate-950"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans']">
                Pharma<span className="text-teal-400">Lead</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full">
                AI Platform
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">Life Sciences & Pharmaceutical Intelligence</p>
          </div>
        </div>

        {/* Global Persona / Role Switcher Tabs */}
        <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 shadow-inner">
          <button
            onClick={() => onChangeRole('management')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${currentRole === 'management'
                ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Management</span>
          </button>

          <button
            onClick={() => onChangeRole('rep')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${currentRole === 'rep'
                ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Medical Rep</span>
          </button>

          <button
            onClick={() => onChangeRole('customer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${currentRole === 'customer'
                ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Customer (HCP/Hospital)</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* AI Copilot Quick Button */}
          <button
            onClick={onOpenCopilot}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-teal-500/15 text-teal-300 border border-teal-500/30 hover:border-teal-400 hover:bg-teal-500/25 transition-all glow-teal"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>AI Copilot</span>
          </button>

          {/* Quick Capture Lead Button (For Management and Reps) */}
          {currentRole !== 'customer' && (
            <button
              onClick={onOpenCapture}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-teal-500 text-slate-950 hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              <span className="hidden lg:inline">Ingest Lead</span>
            </button>
          )}

          {/* Notifications */}
          <button
            onClick={onToggleAlerts}
            className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all"
            title="Activity Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-teal-500 text-slate-950 rounded-full">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {/* User Persona Profile Pill */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold ${currentRole === 'management'
                ? 'bg-teal-950/80 border-teal-500/40 text-teal-400'
                : currentRole === 'rep'
                  ? 'bg-cyan-950/80 border-cyan-500/40 text-cyan-400'
                  : 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400'
              }`}>
              {currentRole === 'management' ? 'VP' : currentRole === 'rep' ? 'MR' : 'HCP'}
            </div>
            <div className="hidden xl:block text-left">
              <p className="text-xs font-medium text-slate-200 leading-none">
                {currentRole === 'management' ? 'Dr. Rajesh Rao' : currentRole === 'rep' ? 'Dr. Vikram Malhotra' : 'Dr. K. S. Ramesh'}
              </p>
              <p className="text-[10px] text-slate-400 leading-none mt-1">
                {currentRole === 'management' ? 'VP Commercial Ops' : currentRole === 'rep' ? 'Bengaluru Rep' : 'Director of Oncology'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};
