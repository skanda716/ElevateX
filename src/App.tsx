import React, { useState } from 'react';
import { 
  Building2, 
  BrainCircuit, 
  UserCheck, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Bell, 
  X,
  FileCheck2,
  AlertTriangle,
  CheckCircle2,
  Users,
  Briefcase
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ManagementDashboard } from './components/dashboards/ManagementDashboard';
import { MedicalRepDashboard } from './components/dashboards/MedicalRepDashboard';
import { CustomerPortalDashboard } from './components/dashboards/CustomerPortalDashboard';
import { LeadCaptureModal } from './components/LeadCaptureModal';
import { LeadDetailDrawer } from './components/LeadDetailDrawer';
import { SmartAssignmentModal } from './components/SmartAssignmentModal';
import { GenAICopilotDrawer } from './components/GenAICopilotDrawer';
import { INITIAL_LEADS, INITIAL_SALES_REPS, INITIAL_ACTIVITIES } from './data/mockData';
import { Lead, SalesRep, LeadStage, ActivityEvent, UserRole } from './types';

export const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [salesReps, setSalesReps] = useState<SalesRep[]>(INITIAL_SALES_REPS);
  const [activities, setActivities] = useState<ActivityEvent[]>(INITIAL_ACTIVITIES);

  // Active User Persona Role: Management | Medical Rep | Customer
  const [currentRole, setCurrentRole] = useState<UserRole>('management');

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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Navbar with Persona Role Switcher */}
      <Navbar
        currentRole={currentRole}
        onChangeRole={(role) => {
          setCurrentRole(role);
          showToast(`Switched view to ${role === 'management' ? 'Management Dashboard' : role === 'rep' ? 'Medical Representative Dashboard' : 'Customer & Hospital Portal'}`);
        }}
        onOpenCapture={() => setIsCaptureModalOpen(true)}
        onOpenCopilot={() => setIsCopilotOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        unreadAlertsCount={activities.length}
        onToggleAlerts={() => setShowAlertsPopover(!showAlertsPopover)}
      />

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

        {/* Dynamic Persona Dashboard Rendering */}
        {currentRole === 'management' && (
          <ManagementDashboard
            leads={leads}
            salesReps={salesReps}
            activities={activities}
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
            currentRep={salesReps[0]} // Dr. Vikram Malhotra (Bengaluru Oncology)
            leads={leads}
            onSelectLead={handleSelectLead}
            onOpenCopilot={handleOpenCopilotForLead}
            onOpenCapture={() => setIsCaptureModalOpen(true)}
          />
        )}

        {currentRole === 'customer' && (
          <CustomerPortalDashboard />
        )}

      </main>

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
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 border border-teal-500/40 text-teal-300 text-xs font-semibold shadow-2xl animate-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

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
  );
};

export default App;
