import React, { useEffect, useState } from 'react';
import {
  Bell,
  X,
  CheckCircle2
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ManagementDashboard } from './components/dashboards/ManagementDashboard';
import { MedicalRepDashboard } from './components/dashboards/MedicalRepDashboard';
import { CustomerPortalDashboard } from './components/dashboards/CustomerPortalDashboard';
import { SettingsView } from './components/SettingsView';
import { LoginScreen } from './components/LoginScreen';
import { LeadCaptureModal } from './components/LeadCaptureModal';
import { LeadDetailDrawer } from './components/LeadDetailDrawer';
import { SmartAssignmentModal } from './components/SmartAssignmentModal';
import { GenAICopilotDrawer } from './components/GenAICopilotDrawer';
import { INITIAL_LEADS, INITIAL_SALES_REPS, INITIAL_ACTIVITIES } from './data/mockData';
import { LANGUAGE_OPTIONS } from './i18n/translations';
import { apiService, setAuthToken } from './services/api';
import {
  Lead,
  SalesRep,
  LeadStage,
  ActivityEvent,
  UserRole,
  ManagementTab,
  RepTab,
  CustomerTab,
  AppTheme,
  AppLanguage,
  UserProfile
} from './types';

const DEFAULT_PROFILES: Record<UserRole, UserProfile> = {
  management: {
    role: 'management',
    name: 'Dr. Rajesh Rao',
    title: 'VP Commercial Ops',
    email: 'rajesh.rao@pharmalead.ai',
    phone: '+91 98450 90120',
    organizationOrTerritory: 'Pan-India Commercial Operations',
    specialtiesOrDepartment: 'Executive Governance • DPDPA & HIPAA'
  },
  rep: {
    role: 'rep',
    name: INITIAL_SALES_REPS[0].name,
    title: INITIAL_SALES_REPS[0].role,
    email: INITIAL_SALES_REPS[0].email,
    phone: INITIAL_SALES_REPS[0].phone,
    organizationOrTerritory: INITIAL_SALES_REPS[0].territory,
    specialtiesOrDepartment: INITIAL_SALES_REPS[0].specialties.join(', ')
  },
  customer: {
    role: 'customer',
    name: 'Dr. K. S. Ramesh',
    title: 'Director of Oncology & Chief Tumor Board',
    email: 'ks.ramesh@manipalcancer.org',
    phone: '+91 80 2502 4444',
    organizationOrTerritory: 'Manipal Comprehensive Cancer Center',
    specialtiesOrDepartment: 'NABH & JCI Accredited',
    accountCode: 'Institutional Account #MCC-8821'
  }
};

export const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [salesReps, setSalesReps] = useState<SalesRep[]>(INITIAL_SALES_REPS);
  const [activities, setActivities] = useState<ActivityEvent[]>(INITIAL_ACTIVITIES);

  // Active User Persona Role: Management | Medical Rep | Customer
  const [currentRole, setCurrentRole] = useState<UserRole>('management');
  const [mgmtTab, setMgmtTab] = useState<ManagementTab>('overview');
  const [repTab, setRepTab] = useState<RepTab>('accounts');
  const [customerTab, setCustomerTab] = useState<CustomerTab>('requests');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Theme, Language & Editable Persona Profiles
  const [theme, setTheme] = useState<AppTheme>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('pharmalead_theme') : null;
    return saved === 'light' ? 'light' : 'dark';
  });
  const [language, setLanguage] = useState<AppLanguage>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('pharmalead_lang') : null;
    return LANGUAGE_OPTIONS.some(opt => opt.id === saved) ? (saved as AppLanguage) : 'en';
  });
  const [profiles, setProfiles] = useState<Record<UserRole, UserProfile>>(DEFAULT_PROFILES);
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedAuth = window.localStorage.getItem('pharmalead_auth');
      return savedAuth === 'true';
    }
    return false;
  });

  const handleLogin = (role: UserRole, userEmail?: string, userName?: string) => {
    setCurrentRole(role);
    setIsAuthenticated(true);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('pharmalead_auth', 'true');
    }
    apiService.loginOAuth2(role, userEmail, userName);
    if (userName || userEmail) {
      setProfiles(prev => ({
        ...prev,
        [role]: {
          ...prev[role],
          ...(userName ? { name: userName } : {}),
          ...(userEmail ? { email: userEmail } : {})
        }
      }));
    }
    const displayName = userName || profiles[role].name;
    showToast(`Welcome, ${displayName}! Signed into ${role === 'management' ? 'Management Command Center' : role === 'rep' ? 'Medical Representative Field Dashboard' : 'Customer & Hospital Portal'}.`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsSettingsOpen(false);
    setAuthToken(null);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('pharmalead_auth');
    }
    showToast('Signed out of PharmaLead AI session successfully.');
  };

  // Sync with live FastAPI backend on port 8000
  useEffect(() => {
    let active = true;
    const syncBackend = async () => {
      const health = await apiService.checkHealth();
      if (!active) return;
      setBackendOnline(health.online);
      if (health.online) {
        try {
          const [liveLeads, liveReps] = await Promise.all([
            apiService.fetchLeads(),
            apiService.fetchReps()
          ]);
          if (active && liveLeads && liveLeads.length > 0) {
            setLeads(liveLeads);
          }
          if (active && liveReps && liveReps.length > 0) {
            setSalesReps(liveReps);
          }
        } catch (e) {
          console.warn('Backend sync error:', e);
        }
      }
    };
    syncBackend();
    const interval = setInterval(async () => {
      const h = await apiService.checkHealth();
      if (active) setBackendOnline(h.online);
    }, 12000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    window.localStorage.setItem('pharmalead_theme', theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('pharmalead_lang', language);
  }, [language]);

  // Modals & Drawers
  const [isCaptureModalOpen, setIsCaptureModalOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [showAlertsPopover, setShowAlertsPopover] = useState(false);

  // Active Lead for Modals
  const [focusedLead, setFocusedLead] = useState<Lead | null>(leads[0]);

  // Global search
  const [searchTerm, setSearchTerm] = useState('');

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Handlers
  const handleLeadCaptured = (newLead: Lead) => {
    setLeads(prev => [newLead, ...prev]);
    const newActivity: ActivityEvent = {
      id: `act-${Date.now()}`,
      leadId: newLead.id,
      timestamp: 'Just now',
      title: 'New Lead Ingested & AI Qualified',
      description: `${newLead.organizationName} (${newLead.therapeuticArea}) scored ${newLead.qualificationScore}/100.`,
      actor: 'PharmaLead Ingestion Engine',
      actorRole: 'AI Engine',
      type: 'enrichment'
    };
    setActivities(prev => [newActivity, ...prev]);
    showToast(`Lead for ${newLead.organizationName} captured & scored ${newLead.qualificationScore}/100!`);
  };

  const handleAssignLead = (leadId: string, rep: SalesRep) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        return {
          ...l,
          assignedRepId: rep.id,
          assignedRepName: rep.name,
          stage: l.stage === 'Capture' || l.stage === 'AI Qualified' ? 'Assigned' : l.stage
        };
      }
      return l;
    }));

    // Update Rep workload
    setSalesReps(prev => prev.map(r => {
      if (r.id === rep.id) {
        return {
          ...r,
          currentWorkload: r.currentWorkload + 1,
          activeDealsCount: r.activeDealsCount + 1
        };
      }
      return r;
    }));

    const targetLead = leads.find(l => l.id === leadId);
    const newActivity: ActivityEvent = {
      id: `act-${Date.now()}`,
      leadId,
      timestamp: 'Just now',
      title: 'Territory Representative Assigned',
      description: `Matched & assigned to ${rep.name} (${rep.territory}) with ${rep.winRate}% win rate.`,
      actor: 'Assignment Engine v3.2',
      actorRole: 'AI Engine',
      type: 'assignment'
    };
    setActivities(prev => [newActivity, ...prev]);
    showToast(`Assigned ${targetLead?.organizationName || 'lead'} to ${rep.name}!`);
  };

  const handleUpdateStage = (leadId: string, newStage: LeadStage) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        return { ...l, stage: newStage };
      }
      return l;
    }));
    const targetLead = leads.find(l => l.id === leadId);
    showToast(`${targetLead?.organizationName} moved to ${newStage}`);
  };

  const handleSelectLead = (lead: Lead) => {
    setFocusedLead(lead);
    setIsDetailDrawerOpen(true);
  };

  const handleOpenAssignModal = (lead: Lead) => {
    setFocusedLead(lead);
    setIsAssignModalOpen(true);
  };

  const handleOpenCopilotForLead = (lead: Lead) => {
    setFocusedLead(lead);
    setIsCopilotOpen(true);
  };

  const activeRepProfile = profiles.rep;
  const effectiveCurrentRep: SalesRep = {
    ...salesReps[0],
    name: activeRepProfile.name,
    role: activeRepProfile.title,
    email: activeRepProfile.email,
    phone: activeRepProfile.phone,
    territory: activeRepProfile.organizationOrTerritory
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} language={language} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row font-['Plus_Jakarta_Sans',sans-serif]">

      {/* Left Sidebar Navigation Dedicated to Logged-in Persona */}
      <Navbar
        currentRole={currentRole}
        mgmtTab={mgmtTab}
        onChangeMgmtTab={(tab) => {
          setMgmtTab(tab);
          setIsSettingsOpen(false);
        }}
        repTab={repTab}
        onChangeRepTab={(tab) => {
          setRepTab(tab);
          setIsSettingsOpen(false);
        }}
        customerTab={customerTab}
        onChangeCustomerTab={(tab) => {
          setCustomerTab(tab);
          setIsSettingsOpen(false);
        }}
        isSettingsOpen={isSettingsOpen}
        onOpenSettings={() => setIsSettingsOpen(true)}
        language={language}
        activeProfile={profiles[currentRole]}
        onOpenCapture={() => setIsCaptureModalOpen(true)}
        onOpenCopilot={() => setIsCopilotOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        unreadAlertsCount={activities.length}
        onToggleAlerts={() => setShowAlertsPopover(!showAlertsPopover)}
        backendOnline={backendOnline}
        onLogout={handleLogout}
      />

      {/* Right Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Main Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">

          {/* Real-time Alerts Popover Dropdown */}
          {showAlertsPopover && (
            <div className="mb-4 p-4 rounded-xl glass-panel border border-slate-700 shadow-2xl relative animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800 text-xs font-bold text-white">
                <span className="flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-teal-400" />
                  Live Life Sciences Activity & Notifications
                </span>
                <button
                  onClick={() => setShowAlertsPopover(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 max-h-52 overflow-y-auto text-xs">
                {activities.slice(0, 5).map(a => (
                  <div key={a.id} className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex justify-between items-start">
                    <div>
                      <h5 className="font-bold text-slate-200">{a.title}</h5>
                      <p className="text-[11px] text-slate-400">{a.description}</p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 shrink-0 ml-2">{a.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Separate Settings View or Active Persona Dashboard */}
          {isSettingsOpen ? (
            <SettingsView
              theme={theme}
              onChangeTheme={(nextTheme) => {
                setTheme(nextTheme);
                showToast(`Theme switched to ${nextTheme === 'dark' ? 'Dark' : 'Light'} mode`);
              }}
              language={language}
              onChangeLanguage={(nextLang) => {
                setLanguage(nextLang);
                showToast(`Interface language updated (${nextLang.toUpperCase()})`);
              }}
              currentRole={currentRole}
              profiles={profiles}
              onUpdateProfile={(role, updated) => {
                setProfiles(prev => ({ ...prev, [role]: updated }));
                showToast(`Updated ${role === 'rep' ? 'Medical Rep' : role === 'customer' ? 'Customer' : 'Management'} profile info`);
              }}
              onResetProfile={(role) => {
                setProfiles(prev => ({ ...prev, [role]: DEFAULT_PROFILES[role] }));
                showToast(`Reset ${role === 'rep' ? 'Medical Rep' : role === 'customer' ? 'Customer' : 'Management'} profile to default`);
              }}
              currentRep={effectiveCurrentRep}
              onBack={() => setIsSettingsOpen(false)}
              onLogout={handleLogout}
            />
          ) : (
            <>
              {currentRole === 'management' && (
                <ManagementDashboard
                  leads={leads}
                  salesReps={salesReps}
                  activities={activities}
                  activeTab={mgmtTab}
                  userProfile={profiles.management}
                  onSelectLead={handleSelectLead}
                  onOpenAssign={handleOpenAssignModal}
                  onOpenCopilot={handleOpenCopilotForLead}
                  onOpenCapture={() => setIsCaptureModalOpen(true)}
                  onAssignLead={handleAssignLead}
                  onUpdateStage={handleUpdateStage}
                />
              )}

              {currentRole === 'rep' && (
                <MedicalRepDashboard
                  currentRep={effectiveCurrentRep}
                  leads={leads}
                  activeTab={repTab}
                  userProfile={profiles.rep}
                  onSelectLead={handleSelectLead}
                  onOpenCopilot={handleOpenCopilotForLead}
                  onOpenCapture={() => setIsCaptureModalOpen(true)}
                />
              )}

              {currentRole === 'customer' && (
                <CustomerPortalDashboard
                  activeTab={customerTab}
                  customerProfile={profiles.customer}
                />
              )}
            </>
          )}

        </main>

        {/* Footer */}
        <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500">
          <div className="flex items-center justify-center gap-3 mb-1 text-[11px] text-slate-400 font-medium">
            <span>Active Persona: <strong className="text-teal-400 uppercase">{currentRole}</strong></span>
            <span>•</span>
            <span>DPDPA & HIPAA Compliant</span>
            <span>•</span>
            <span>J N N College of Engineering (IEEE Mangalore Subsection)</span>
          </div>
          <p className="text-[10px] text-slate-600">
            PharmaLead AI — AI-Powered Lead Qualification, Intelligent Assignment and Opportunity Acceleration
          </p>
        </footer>
      </div>

      {/* Global Modals and Drawers */}
      <LeadCaptureModal
        isOpen={isCaptureModalOpen}
        onClose={() => setIsCaptureModalOpen(false)}
        onLeadCaptured={handleLeadCaptured}
      />

      {focusedLead && (
        <LeadDetailDrawer
          lead={focusedLead}
          isOpen={isDetailDrawerOpen}
          onClose={() => setIsDetailDrawerOpen(false)}
          onOpenAssign={handleOpenAssignModal}
          onOpenCopilot={handleOpenCopilotForLead}
          assignedRep={salesReps.find(r => r.id === focusedLead.assignedRepId)}
        />
      )}

      {focusedLead && (
        <SmartAssignmentModal
          lead={focusedLead}
          reps={salesReps}
          isOpen={isAssignModalOpen}
          onClose={() => setIsAssignModalOpen(false)}
          onAssign={handleAssignLead}
        />
      )}

      <GenAICopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        selectedLead={focusedLead || leads[0]}
        allLeads={leads}
        userProfile={profiles[currentRole]}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 border border-teal-500/40 text-teal-300 text-xs font-semibold shadow-2xl animate-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
};

export default App;
