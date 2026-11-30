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
  AlertCircle,
  TrendingUp,
  Briefcase,
  ChevronRight,
  Send
} from 'lucide-react';
import { Lead, SalesRep, RepVisitTask } from '../../types';
import { INITIAL_REP_VISITS } from '../../data/mockData';

interface MedicalRepDashboardProps {
  currentRep: SalesRep;
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onOpenCopilot: (lead: Lead) => void;
  onOpenCapture: () => void;
}

export const MedicalRepDashboard: React.FC<MedicalRepDashboardProps> = ({
  currentRep,
  leads,
  onSelectLead,
  onOpenCopilot,
  onOpenCapture
}) => {
  const [visits, setVisits] = useState<RepVisitTask[]>(INITIAL_REP_VISITS);
  const [selectedVisitId, setSelectedVisitId] = useState<string>(visits[0]?.id || '');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'hot' | 'stalled'>('all');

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
      
      {/* Rep Profile Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-teal-950/20 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img 
            src={currentRep.avatar} 
            alt={currentRep.name} 
            className="w-14 h-14 rounded-2xl object-cover border-2 border-teal-500/40 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">{currentRep.name}</h1>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {currentRep.status}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {currentRep.role} • <span className="text-teal-400">{currentRep.territory}</span>
            </p>
            <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-300">
              <span className="bg-slate-800 px-2 py-0.5 rounded text-teal-300">
                Specialties: {currentRep.specialties.join(', ')}
              </span>
            </div>
          </div>
        </div>

        {/* Rep Quota Metrics */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Active Accounts</span>
            <div className="text-lg font-black text-white">{myAssignedLeads.length}</div>
          </div>
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Win Rate</span>
            <div className="text-lg font-black text-emerald-400">{currentRep.winRate}%</div>
          </div>
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Q3 Quota</span>
            <div className="text-lg font-black text-cyan-400">{currentRep.quarterlyQuotaAchieved}%</div>
          </div>

          <button
            onClick={() => onOpenCopilot(myAssignedLeads[0])}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Field Assistant</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Daily Call Planner & Pre-Meeting Brief, Right Assigned Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Daily Hospital Beat & Call Planner (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-400" />
                <h3 className="text-xs font-bold text-white">
                  Today's Field Route & Hospital Beat Schedule
                </h3>
              </div>
              <span className="text-[10px] font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded">
                {visits.filter(v => v.completed).length}/{visits.length} Completed
              </span>
            </div>

            <div className="space-y-3">
              {visits.map(visit => {
                const isSelected = visit.id === selectedVisit.id;

                return (
                  <div
                    key={visit.id}
                    onClick={() => setSelectedVisitId(visit.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-teal-500 bg-teal-950/20 shadow-md' 
                        : 'border-slate-800/80 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleVisitComplete(visit.id);
                          }}
                          className="mt-0.5 text-slate-400 hover:text-teal-400 transition-colors"
                        >
                          {visit.completed ? (
                            <CheckSquare className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold ${visit.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                              {visit.organizationName}
                            </span>
                            <span className={`px-1.5 py-0.2 text-[9px] font-bold rounded ${
                              visit.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-300'
                            }`}>
                              {visit.priority}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {visit.contactPerson} ({visit.designation})
                          </p>
                          <p className="text-[10px] text-teal-400 flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" /> {visit.timeSlot} • <MapPin className="w-3 h-3 ml-1" /> {visit.department}
                          </p>
                        </div>
                      </div>

                      <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pre-Meeting Clinical Brief & Objection Handler */}
          {selectedVisit && (
            <div className="glass-card p-5 rounded-xl border border-teal-500/30 bg-gradient-to-br from-slate-900/90 to-teal-950/20">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-xs">
                <span className="font-bold text-teal-400 flex items-center gap-1.5">
                  <FileText className="w-4 h-4" /> Pre-Meeting Clinical Briefing Dossier
                </span>
                <span className="text-[10px] text-slate-400">{selectedVisit.organizationName}</span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px] font-medium">Objective of Hospital Discussion:</span>
                  <p className="text-white font-semibold">{selectedVisit.purpose}</p>
                </div>

                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-300 space-y-1.5">
                  <span className="text-teal-400 font-bold block">Key Value Points to Highlight:</span>
                  <p>• Emphasize FDA & CDSCO certified turnaround time of 4 hours for emergency assays.</p>
                  <p>• Zero cold-chain compromise guarantee backed by continuous digital data-loggers.</p>
                  <p>• 18% savings over existing institutional list prices with bulk hospital formulary agreement.</p>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => {
                      const matchedLead = leads.find(l => l.organizationName.includes(selectedVisit.organizationName.split(' ')[0]));
                      if (matchedLead) onOpenCopilot(matchedLead);
                    }}
                    className="flex-1 py-2 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all flex items-center justify-center gap-1.5 shadow-md shadow-teal-500/20"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Draft Clinical Email / WhatsApp Pitch
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Assigned Accounts & Lead Follow-Up Queue (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            
            {/* Header + Filters */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 mb-3 border-b border-slate-800 gap-2">
              <div>
                <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-teal-400" />
                  My Territory Account Pipeline
                </h3>
                <span className="text-[11px] text-slate-400">{myAssignedLeads.length} Healthcare Accounts Assigned</span>
              </div>

              <div className="flex items-center gap-1 text-[11px]">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-2 py-1 rounded ${activeFilter === 'all' ? 'bg-teal-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
                >
                  All ({myAssignedLeads.length})
                </button>
                <button
                  onClick={() => setActiveFilter('hot')}
                  className={`px-2 py-1 rounded ${activeFilter === 'hot' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
                >
                  Hot Tiers
                </button>
                <button
                  onClick={() => setActiveFilter('stalled')}
                  className={`px-2 py-1 rounded ${activeFilter === 'stalled' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
                >
                  Stalled
                </button>
              </div>
            </div>

            {/* Quick Search */}
            <div className="relative mb-3">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search assigned doctors, hospitals, drugs..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
              />
            </div>

            {/* Accounts List */}
            <div className="space-y-2.5 max-h-[58vh] overflow-y-auto">
              {filteredLeads.map(lead => (
                <div
                  key={lead.id}
                  onClick={() => onSelectLead(lead)}
                  className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-bold text-white group-hover:text-teal-400 transition-colors">
                          {lead.organizationName}
                        </h4>
                        <span className={`px-1.5 py-0.2 text-[9px] font-bold rounded ${
                          lead.tier === 'Hot' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                          {lead.tier}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {lead.contactPerson} • {lead.designation}
                      </p>
                      <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                        {lead.productInterest}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-bold text-teal-400">
                        {lead.qualificationScore}/100
                      </span>
                      <p className="text-[10px] text-slate-500 font-mono">${lead.estimatedValue.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Next Best Action Button */}
                  <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                    <span className="text-teal-300 text-[10px] flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-teal-400" />
                      NBA: {lead.nextBestAction.urgency}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCopilot(lead);
                      }}
                      className="px-2.5 py-1 rounded bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 font-semibold text-[10px] transition-all flex items-center gap-1"
                    >
                      <Send className="w-3 h-3" /> Execute Action
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
