import React, { useState } from 'react';
import {
  Bell,
  Sparkles,
  Plus,
  Dna,
  Users,
  Briefcase,
  Building2,
  Layers,
  BrainCircuit,
  UserCheck,
  TrendingUp,
  ShieldCheck,
  Clock,
  FileText,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Settings,
  LogOut
} from 'lucide-react';
import { AppLanguage, CustomerTab, ManagementTab, RepTab, UserProfile, UserRole } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface NavbarProps {
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  mgmtTab: ManagementTab;
  onChangeMgmtTab: (tab: ManagementTab) => void;
  repTab: RepTab;
  onChangeRepTab: (tab: RepTab) => void;
  customerTab: CustomerTab;
  onChangeCustomerTab: (tab: CustomerTab) => void;
  isSettingsOpen: boolean;
  onOpenSettings: () => void;
  language: AppLanguage;
  activeProfile: UserProfile;
  onOpenCapture: () => void;
  onOpenCopilot: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  unreadAlertsCount: number;
  onToggleAlerts: () => void;
  backendOnline?: boolean;
  onLogout: () => void;
}

const ROLE_OPTIONS: { id: UserRole; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'management', label: 'Management', shortLabel: 'Mgmt', icon: Users },
  { id: 'rep', label: 'Medical Rep', shortLabel: 'Rep', icon: Briefcase },
  { id: 'customer', label: 'Customer (HCP/Hospital)', shortLabel: 'HCP', icon: Building2 }
];

const MANAGEMENT_TABS: { id: ManagementTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Executive Command Center', icon: Layers },
  { id: 'directory', label: 'Lead Capture & Ingestion', icon: Building2 },
  { id: 'qualification', label: 'AI Qualification & Explainability', icon: BrainCircuit },
  { id: 'assignment', label: 'Intelligent Territory Assignment', icon: UserCheck },
  { id: 'copilot', label: 'GenAI Detailing & Copilot', icon: Sparkles },
  { id: 'pipeline', label: 'Opportunity & Deal Prediction', icon: TrendingUp },
  { id: 'compliance', label: 'Compliance & Audit Logs', icon: ShieldCheck }
];

const REP_TABS: { id: RepTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'accounts', label: 'Territory Accounts', icon: Briefcase },
  { id: 'route', label: 'Hospital Visits & Route', icon: Clock },
  { id: 'copilot', label: 'Pre-Call Detailing Intelligence', icon: Sparkles },
  { id: 'performance', label: 'Quota & Performance', icon: TrendingUp }
];

const CUSTOMER_TABS: { id: CustomerTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'requests', label: 'Clinical Inquiries & Samples', icon: Clock },
  { id: 'clinical_docs', label: 'Scientific Dossiers', icon: FileText },
  { id: 'consent', label: 'Consent & Privacy Preferences', icon: ShieldCheck }
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onChangeRole,
  mgmtTab,
  onChangeMgmtTab,
  repTab,
  onChangeRepTab,
  customerTab,
  onChangeCustomerTab,
  isSettingsOpen,
  onOpenSettings,
  language,
  activeProfile,
  onOpenCapture,
  onOpenCopilot,
  unreadAlertsCount,
  onToggleAlerts,
  backendOnline = false,
  onLogout
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const profileName = activeProfile.name;
  const profileTitle = activeProfile.title;

  const profileBadge =
    currentRole === 'management' ? 'VP' : currentRole === 'rep' ? 'MR' : 'HCP';

  const profileBadgeClasses =
    currentRole === 'management'
      ? 'bg-teal-950/80 border-teal-500/40 text-teal-400'
      : currentRole === 'rep'
        ? 'bg-cyan-950/80 border-cyan-500/40 text-cyan-400'
        : 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400';

  const handleSelectRole = (role: UserRole) => {
    onChangeRole(role);
    setMobileOpen(false);
  };

  const handleSelectMgmtTab = (tab: ManagementTab) => {
    onChangeMgmtTab(tab);
    setMobileOpen(false);
  };

  const handleSelectCustomerTab = (tab: CustomerTab) => {
    onChangeCustomerTab(tab);
    setMobileOpen(false);
  };

  const sidebarContent = (compact: boolean) => (
    <div className="flex flex-col h-full">
      {/* Brand Header & Collapse Toggle */}
      <div className={`flex items-center ${compact ? 'justify-center' : 'justify-between'} px-4 py-4 border-b border-slate-800/90`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative flex items-center justify-center w-10 h-10 shrink-0 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-slate-950 shadow-lg shadow-teal-500/20">
            <Dna className="w-6 h-6 animate-pulse" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full border-2 border-slate-950"></div>
          </div>
          {!compact && (
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-white truncate">
                  Pharma<span className="text-teal-400">Lead</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-semibold tracking-wide uppercase bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full shrink-0">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 truncate">Life Sciences Intelligence</p>
            </div>
          )}
        </div>

        {/* Desktop Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all shrink-0"
          title={compact ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {compact ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Mobile Drawer Close Button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
          aria-label="Close navigation menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Navigation Body */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {/* Persona / Role Switcher */}
        <div>
          {!compact && (
            <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {t.personaAccess}
            </p>
          )}
          <div className="space-y-1">
            {ROLE_OPTIONS.map((role) => {
              const Icon = role.icon;
              const isActive = !isSettingsOpen && currentRole === role.id;
              const roleLabel = t.roles[role.id];
              return (
                <button
                  key={role.id}
                  onClick={() => handleSelectRole(role.id)}
                  title={roleLabel}
                  className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'gap-2.5 px-3'} py-2.5 rounded-xl text-xs font-semibold transition-all ${isActive
                      ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/90'
                    }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!compact && <span className="truncate">{roleLabel}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contextual Dashboard Navigation */}
        {currentRole === 'management' && (
          <div>
            {!compact && (
              <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {t.commandCenter}
              </p>
            )}
            <div className="space-y-1">
              {MANAGEMENT_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = !isSettingsOpen && mgmtTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleSelectMgmtTab(tab.id)}
                    title={tab.label}
                    className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'gap-2.5 px-3'} py-2 rounded-xl text-xs font-semibold transition-all ${isActive
                        ? 'bg-teal-500/15 text-teal-400 border border-teal-500/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                      }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!compact && <span className="truncate">{tab.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {currentRole === 'rep' && (
          <div>
            {!compact && (
              <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Medical Rep Navigation
              </p>
            )}
            <div className="space-y-1">
              {REP_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = !isSettingsOpen && repTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onChangeRepTab(tab.id);
                      setMobileOpen(false);
                    }}
                    title={tab.label}
                    className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'gap-2.5 px-3'} py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-teal-500/15 text-teal-400 border border-teal-500/30 font-bold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!compact && <span className="truncate">{tab.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {currentRole === 'customer' && (
          <div>
            {!compact && (
              <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {t.hospitalPortal}
              </p>
            )}
            <div className="space-y-1">
              {CUSTOMER_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = !isSettingsOpen && customerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleSelectCustomerTab(tab.id)}
                    title={tab.label}
                    className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'gap-2.5 px-3'} py-2 rounded-xl text-xs font-semibold transition-all ${isActive
                        ? 'bg-teal-500/15 text-teal-400 border border-teal-500/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                      }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!compact && <span className="truncate">{tab.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div>
          {!compact && (
            <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {t.quickAccess}
            </p>
          )}
          <div className="space-y-2">
            {currentRole !== 'customer' && (
              <button
                onClick={() => {
                  onOpenCapture();
                  setMobileOpen(false);
                }}
                title={t.ingestLead}
                className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'gap-2.5 px-3'} py-2.5 text-xs font-bold rounded-xl bg-teal-500 text-slate-950 hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20`}
              >
                <Plus className="w-4 h-4 stroke-[3] shrink-0" />
                {!compact && <span>{t.ingestLead}</span>}
              </button>
            )}

            <button
              onClick={() => {
                onOpenCopilot();
                setMobileOpen(false);
              }}
              title={t.aiCopilot}
              className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'gap-2.5 px-3'} py-2.5 text-xs font-semibold rounded-xl bg-teal-500/15 text-teal-300 border border-teal-500/30 hover:border-teal-400 hover:bg-teal-500/25 transition-all glow-teal`}
            >
              <Sparkles className="w-4 h-4 text-teal-400 shrink-0" />
              {!compact && <span>{t.aiCopilot}</span>}
            </button>

            <button
              onClick={() => {
                onToggleAlerts();
                setMobileOpen(false);
              }}
              title={t.notifications}
              className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 text-xs font-semibold rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all`}
            >
              <span className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-slate-400 shrink-0" />
                {!compact && <span>{t.notifications}</span>}
              </span>
              {unreadAlertsCount > 0 && (
                <span className={`${compact ? 'hidden' : 'inline-flex'} items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] font-bold bg-teal-500 text-slate-950 rounded-full`}>
                  {unreadAlertsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Separate Settings Section */}
        <div>
          {!compact && (
            <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {t.settings}
            </p>
          )}
          <button
            onClick={() => {
              onOpenSettings();
              setMobileOpen(false);
            }}
            title={t.settings}
            className={`w-full flex items-center ${compact ? 'justify-center px-2' : 'gap-2.5 px-3'} py-2.5 text-xs font-semibold rounded-xl transition-all ${isSettingsOpen
                ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                : 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
            {!compact && <span>{t.settings}</span>}
          </button>
        </div>

        {/* Live Backend API Status Pill */}
        <div className="pt-1">
          {compact ? (
            <div
              className={`flex items-center justify-center p-2 rounded-xl border text-[10px] ${backendOnline
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                }`}
              title={backendOnline ? 'Backend API: Online (Port 8000)' : 'Backend API: Offline'}
            >
              <span className={`w-2 h-2 rounded-full ${backendOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            </div>
          ) : (
            <div
              className={`flex items-center justify-between px-3 py-2 rounded-xl border text-[10px] font-medium transition-all ${backendOnline
                  ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                  : 'bg-amber-950/40 border-amber-500/30 text-amber-300'
                }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className={`w-2 h-2 rounded-full shrink-0 ${backendOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                <span className="truncate">{backendOnline ? 'FastAPI API: 8000' : 'Offline Engine'}</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/60 text-slate-300 shrink-0">
                {backendOnline ? 'Connected' : 'Mock'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Profile & Logout Footer */}
      <div className="p-3 border-t border-slate-800/90 bg-slate-950/60 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            onOpenSettings();
            setMobileOpen(false);
          }}
          title={`${profileName} — ${t.settings}`}
          className="flex-1 flex items-center gap-2.5 px-1 py-1 rounded-xl hover:bg-slate-900/70 transition-colors text-left min-w-0"
        >
          <div className={`w-9 h-9 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${profileBadgeClasses}`}>
            {profileBadge}
          </div>
          {!compact && (
            <div className="min-w-0 text-left">
              <p className="text-xs font-semibold text-slate-200 truncate">{profileName}</p>
              <p className="text-[10px] text-slate-400 truncate">{profileTitle}</p>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            onLogout();
            setMobileOpen(false);
          }}
          title="Sign Out of Workspace"
          className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all shrink-0"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Compact Header (< lg) */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-14 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Open navigation sidebar"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="text-base font-bold tracking-tight text-white">
            Pharma<span className="text-teal-400">Lead</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSettings}
            className={`p-2 rounded-lg border transition-all ${isSettingsOpen
                ? 'bg-teal-500 text-slate-950 border-teal-500'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            title={t.settings}
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenCopilot}
            className="p-2 rounded-lg bg-teal-500/15 text-teal-300 border border-teal-500/30"
            title={t.aiCopilot}
          >
            <Sparkles className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleAlerts}
            className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title={t.notifications}
          >
            <Bell className="w-4 h-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-teal-500 text-slate-950 rounded-full">
                {unreadAlertsCount}
              </span>
            )}
          </button>
          <button
            onClick={onLogout}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full bg-slate-950 border-r border-slate-800 z-10 shadow-2xl">
            {sidebarContent(false)}
          </aside>
        </div>
      )}

      {/* Desktop Left Sidebar (>= lg) */}
      <aside
        className={`hidden lg:flex lg:flex-col shrink-0 sticky top-0 h-screen z-40 border-r border-slate-800 bg-slate-950/90 backdrop-blur-md transition-all duration-200 ${isCollapsed ? 'w-20' : 'w-72'
          }`}
      >
        {sidebarContent(isCollapsed)}
      </aside>
    </>
  );
};
