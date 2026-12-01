import React, { useState } from 'react';
import {
  UserCheck,
  MapPin,
  Award,
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  Mail,
  Phone,
  Building2,
  FileText,
  Search,
  CheckSquare,
  Square,
  TrendingUp,
  Briefcase,
  ChevronRight,
  Send,
  Target,
  BarChart3,
  Flame,
  ShieldCheck,
  Compass,
  Smartphone
} from 'lucide-react';
import { Lead, SalesRep, RepVisitTask, RepTab, UserProfile } from '../../types';
import { INITIAL_REP_VISITS } from '../../data/mockData';
import { apiService } from '../../services/api';

interface MedicalRepDashboardProps {
  currentRep: SalesRep;
  leads: Lead[];
  activeTab?: RepTab;
  userProfile?: UserProfile;
  onSelectLead: (lead: Lead) => void;
  onOpenCopilot: (lead: Lead) => void;
  onOpenCapture: () => void;
}

export const MedicalRepDashboard: React.FC<MedicalRepDashboardProps> = ({
  currentRep,
  leads,
  activeTab = 'accounts',
  userProfile,
  onSelectLead,
  onOpenCopilot,
  onOpenCapture
}) => {
  const displayName = userProfile?.name || currentRep.name;
  const [visits, setVisits] = useState<RepVisitTask[]>(INITIAL_REP_VISITS);
  const [selectedVisitId, setSelectedVisitId] = useState<string>(visits[0]?.id || '');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'hot' | 'stalled'>('all');
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [mobileSyncData, setMobileSyncData] = useState<any>(null);

  const handleToggleMobileApp = async () => {
    const next = !mobilePreviewOpen;
    setMobilePreviewOpen(next);
    if (next) {
      const res = await apiService.fetchMobileSync(currentRep.id);
      if (res) setMobileSyncData(res);
    }
  };

  // Leads assigned to this specific medical representative
  const myAssignedLeads = leads.filter(l =>
    l.assignedRepId === currentRep.id ||
    (l.territory.includes('Bengaluru') && !l.assignedRepId)
  );

  const filteredLeads = myAssignedLeads.filter(l => {
    if (activeFilter === 'hot' && l.tier !== 'Hot') return false;
    if (activeFilter === 'stalled' && !l.stalledWarning) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      return (
        l.organizationName.toLowerCase().includes(q) ||
        l.contactPerson.toLowerCase().includes(q) ||
        l.productInterest.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const toggleVisitComplete = (id: string) => {
    setVisits(prev => prev.map(v => v.id === id ? { ...v, completed: !v.completed } : v));
  };

  const selectedVisit = visits.find(v => v.id === selectedVisitId) || visits[0];

  return (
    <div className="space-y-6">

      {/* Rep Profile Header Banner with Personalized Greeting */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-teal-950/20 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <img
            src={currentRep.avatar}
            alt={displayName}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-teal-500/40 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">
                Hi, <span className="text-teal-400">{displayName}!</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {currentRep.status}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {userProfile?.title || currentRep.role} • <span className="text-teal-400">{userProfile?.organizationOrTerritory || currentRep.territory}</span>
            </p>
            <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-300">
              <span className="bg-slate-800 px-2 py-0.5 rounded text-teal-300">
                Specialties: {currentRep.specialties.join(', ')}
              </span>
            </div>
          </div>
        </div>

        {/* Rep Quota Metrics */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Assigned Accounts</span>
            <div className="text-lg font-black text-white">{myAssignedLeads.length}</div>
          </div>
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Win Rate</span>
            <div className="text-lg font-black text-emerald-400">{currentRep.winRate}%</div>
          </div>
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Quarter Quota</span>
            <div className="text-lg font-black text-cyan-400">{currentRep.quarterlyQuotaAchieved}%</div>
          </div>

          <button
            onClick={handleToggleMobileApp}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all border ${
              mobilePreviewOpen
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-slate-800 text-cyan-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>{mobilePreviewOpen ? 'Close Mobile App' : 'Mobile App Mode'}</span>
          </button>

          <button
            onClick={() => onOpenCopilot(myAssignedLeads[0] || leads[0])}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Field Assistant</span>
          </button>
        </div>
      </div>

      {/* Mobile Companion App Mode (React Native / Flutter Field Preview) */}
      {mobilePreviewOpen && (
        <div className="glass-panel p-5 rounded-2xl border border-cyan-500/30 bg-slate-950/90 flex flex-col items-center">
          <div className="w-full max-w-sm rounded-[2rem] border-4 border-slate-800 bg-slate-900 p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white">PharmaLead Mobile (RN / Flutter)</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">REST Synced</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Syncing priority stops for <strong className="text-teal-300">{displayName}</strong> via <code>/integrations/mobile/sync</code>:
            </p>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {(mobileSyncData?.priority_stops || myAssignedLeads.slice(0, 4).map(l => ({
                lead_id: l.id,
                doctor: l.contactPerson,
                hospital: l.organizationName,
                city: l.territory,
                tier: l.tier,
                score: l.qualificationScore / 100
              }))).map((stop: any, idx: number) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{stop.hospital}</div>
                    <div className="text-[10px] text-slate-400">{stop.doctor} • {stop.city}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300">
                    {stop.tier}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Standalone Route & Hospital Visits Tab */}
      {activeTab === 'route' && (
        <div className="space-y-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-teal-400" />
                <div>
                  <h2 className="text-sm font-bold text-white">Daily Hospital Route & Visit Schedule</h2>
                  <p className="text-xs text-slate-400">Optimized itinerary minimizing intra-city travel time</p>
                </div>
              </div>
              <span className="text-xs font-mono text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
                {visits.filter(v => v.completed).length}/{visits.length} Completed
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visits.map((visit, idx) => (
                <div
                  key={visit.id}
                  onClick={() => setSelectedVisitId(visit.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${visit.id === selectedVisit.id
                      ? 'border-teal-500 bg-teal-950/20 shadow-lg'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVisitComplete(visit.id);
                        }}
                        className="mt-1 text-slate-400 hover:text-teal-400"
                      >
                        {visit.completed ? (
                          <CheckSquare className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-500">Stop #{idx + 1}</span>
                          <span className={`text-sm font-bold ${visit.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                            {visit.organizationName}
                          </span>
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${visit.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-300'
                            }`}>
                            {visit.priority}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">
                          {visit.contactPerson} • <span className="text-slate-400">{visit.designation}</span>
                        </p>
                        <p className="text-xs text-teal-400 flex items-center gap-2 mt-1.5">
                          <Clock className="w-3.5 h-3.5" /> {visit.timeSlot}
                          <MapPin className="w-3.5 h-3.5 ml-2" /> {visit.department}
                        </p>
                        <p className="text-[11px] text-slate-400 italic mt-2 bg-slate-950/50 p-2 rounded-lg border border-slate-800/80">
                          Goal: {visit.purpose}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Standalone Pre-Call Detailing Intelligence Tab */}
      {activeTab === 'copilot' && (
        <div className="space-y-4">
          <div className="glass-panel p-6 rounded-2xl border border-teal-500/30 bg-gradient-to-br from-slate-900 via-teal-950/20 to-slate-900">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-400" />
                <div>
                  <h2 className="text-base font-bold text-white">Pre-Meeting Clinical Detailing Briefings</h2>
                  <p className="text-xs text-slate-400">Targeted talking points and pharmacoeconomic objection handlers</p>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 font-semibold">
                Account: {selectedVisit.organizationName}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-wider block mb-2">
                    Clinical Objective & Discussion Target
                  </span>
                  <p className="text-sm font-semibold text-white leading-relaxed">
                    {selectedVisit.purpose}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                    Key Value Points to Deliver
                  </span>
                  <p className="text-xs text-slate-300">• Emphasize FDA & CDSCO certified turnaround time of 4 hours for emergency assays.</p>
                  <p className="text-xs text-slate-300">• Zero cold-chain compromise guarantee backed by continuous digital data-loggers.</p>
                  <p className="text-xs text-slate-300">• 18% savings over existing institutional list prices with bulk hospital formulary agreement.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-2">
                    Anticipated Committee Objections
                  </span>
                  <div className="p-2.5 rounded-lg bg-slate-950/70 text-xs text-slate-300 border border-slate-800">
                    <strong className="text-amber-400 block mb-0.5">Price & Budget Objection:</strong>
                    "We have already negotiated institutional discount contracts with our primary supplier."
                    <p className="text-teal-300 mt-1 italic font-medium">Handler: Present pharmacoeconomic bundle reducing readmission penalties and lowering per-patient episode costs.</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const matchedLead = leads.find(l => l.organizationName.includes(selectedVisit.organizationName.split(' ')[0])) || leads[0];
                    if (matchedLead) onOpenCopilot(matchedLead);
                  }}
                  className="w-full py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate AI Clinical Pitch / Email Draft
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Standalone Quota & Performance Analytics Tab */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold uppercase">Quarterly Quota</span>
              <div className="text-3xl font-black text-cyan-400 mt-1">{currentRep.quarterlyQuotaAchieved}%</div>
              <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${Math.min(currentRep.quarterlyQuotaAchieved, 100)}%` }}></div>
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold uppercase">Overall Win Rate</span>
              <div className="text-3xl font-black text-emerald-400 mt-1">{currentRep.winRate}%</div>
              <p className="text-[11px] text-slate-400 mt-2">+6% higher than territory regional average</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold uppercase">Active Opportunities</span>
              <div className="text-3xl font-black text-white mt-1">{myAssignedLeads.length}</div>
              <p className="text-[11px] text-teal-400 mt-2">{myAssignedLeads.filter(l => l.tier === 'Hot').length} Hot Institutional Leads</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold uppercase">Capacity Utilization</span>
              <div className="text-3xl font-black text-teal-300 mt-1">
                {Math.round((currentRep.currentWorkload / currentRep.maxCapacity) * 100)}%
              </div>
              <p className="text-[11px] text-slate-400 mt-2">{currentRep.currentWorkload} of {currentRep.maxCapacity} max capacity</p>
            </div>
          </div>
        </div>
      )}

      {/* Standalone Territory Accounts Tab (or Default) */}
      {(activeTab === 'accounts' || !activeTab) && (
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-teal-400" />
                <span>My Territory Account Pipeline & Action Queue</span>
              </h2>
              <span className="text-xs text-slate-400">{myAssignedLeads.length} Institutional Accounts Assigned</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${activeFilter === 'all' ? 'bg-teal-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
              >
                All ({myAssignedLeads.length})
              </button>
              <button
                onClick={() => setActiveFilter('hot')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${activeFilter === 'hot' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
              >
                Hot Tiers ({myAssignedLeads.filter(l => l.tier === 'Hot').length})
              </button>
              <button
                onClick={() => setActiveFilter('stalled')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${activeFilter === 'stalled' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
              >
                Stalled ({myAssignedLeads.filter(l => l.stalledWarning).length})
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search assigned clinicians, hospitals, therapeutic formulary..."
              className="w-full pl-10 pr-4 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
            />
          </div>

          {/* Accounts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
            {filteredLeads.map(lead => (
              <div
                key={lead.id}
                onClick={() => onSelectLead(lead)}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/50 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors">
                        {lead.organizationName}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {lead.contactPerson} • {lead.designation}
                      </p>
                    </div>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${lead.tier === 'Hot' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}>
                      {lead.tier}
                    </span>
                  </div>

                  <p className="text-xs text-teal-300 mt-2 font-medium">
                    Interest: {lead.productInterest}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">AI Score</span>
                    <span className="font-mono font-bold text-teal-400">{lead.qualificationScore}/100</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Opportunity</span>
                    <span className="font-mono font-bold text-white">${lead.estimatedValue.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenCopilot(lead);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 font-semibold text-xs flex items-center gap-1 transition-all"
                  >
                    <Send className="w-3 h-3" /> Action
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
