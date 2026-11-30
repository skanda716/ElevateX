import React, { useState } from 'react';
import { 
  Layers, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle2, 
  DollarSign, 
  Building2,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { Lead, LeadStage, SalesRep } from '../../types';

interface OpportunityPipelineTabProps {
  leads: Lead[];
  salesReps: SalesRep[];
  onSelectLead: (lead: Lead) => void;
  onUpdateStage: (leadId: string, newStage: LeadStage) => void;
  onOpenCopilot: (lead: Lead) => void;
}

const STAGES: { stage: LeadStage; title: string; color: string }[] = [
  { stage: 'Capture', title: '1. Ingested & Capture', color: 'border-slate-700 bg-slate-900/50' },
  { stage: 'AI Qualified', title: '2. AI Qualified & Scored', color: 'border-teal-500/30 bg-teal-950/20' },
  { stage: 'Assigned', title: '3. Rep Assigned', color: 'border-cyan-500/30 bg-cyan-950/20' },
  { stage: 'Clinical Discussion', title: '4. Clinical Discussion', color: 'border-indigo-500/30 bg-indigo-950/20' },
  { stage: 'Proposal', title: '5. Commercial Proposal', color: 'border-amber-500/30 bg-amber-950/20' },
  { stage: 'Won', title: '6. Closed / Won Opportunity', color: 'border-emerald-500/30 bg-emerald-950/20' }
];

export const OpportunityPipelineTab: React.FC<OpportunityPipelineTabProps> = ({
  leads,
  salesReps,
  onSelectLead,
  onUpdateStage,
  onOpenCopilot
}) => {
  const [selectedView, setSelectedView] = useState<'kanban' | 'analytics'>('kanban');

  // Move forward stage
  const handleNextStage = (lead: Lead, e: React.MouseEvent) => {
    e.stopPropagation();
    const currentIndex = STAGES.findIndex(s => s.stage === lead.stage);
    if (currentIndex < STAGES.length - 1) {
      onUpdateStage(lead.id, STAGES[currentIndex + 1].stage);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Controls & View Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-4 rounded-xl border border-slate-800">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-teal-400" />
            <span>Opportunity Pipeline & Conversion Prediction (Module 5 & 6)</span>
          </h2>
          <p className="text-xs text-slate-400">
            Track deals through sales acceleration stages with ML conversion probability & risk indicators
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedView('kanban')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedView === 'kanban'
                ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Pipeline Stage Board
          </button>
          <button
            onClick={() => setSelectedView('analytics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedView === 'analytics'
                ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Management Analytics
          </button>
        </div>
      </div>

      {selectedView === 'kanban' ? (
        /* Kanban Board */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 overflow-x-auto pb-4">
          {STAGES.map((col) => {
            const colLeads = leads.filter(l => l.stage === col.stage);
            const colValue = colLeads.reduce((acc, curr) => acc + curr.estimatedValue, 0);

            return (
              <div 
                key={col.stage}
                className="flex flex-col rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 min-w-[230px]"
              >
                {/* Column Header */}
                <div className="pb-2.5 mb-2.5 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-white leading-tight">{col.title}</h3>
                    <span className="text-[10px] text-slate-400 font-mono">
                      ${(colValue / 1000).toFixed(0)}k pipeline
                    </span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-teal-400 text-[10px] font-bold flex items-center justify-center">
                    {colLeads.length}
                  </span>
                </div>

                {/* Column Cards */}
                <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[68vh]">
                  {colLeads.map((lead) => {
                    const rep = salesReps.find(r => r.id === lead.assignedRepId);

                    return (
                      <div
                        key={lead.id}
                        onClick={() => onSelectLead(lead)}
                        className="glass-card p-3 rounded-xl border border-slate-800 hover:border-teal-500/50 cursor-pointer transition-all relative group"
                      >
                        {/* Stalled or Duplicate warning badge */}
                        {lead.stalledWarning && (
                          <div className="flex items-center gap-1 text-[10px] text-rose-400 font-semibold mb-1.5 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                            <AlertTriangle className="w-3 h-3" /> Stalled (No response &gt; 12d)
                          </div>
                        )}

                        <div className="flex items-start justify-between gap-1 mb-1">
                          <span className="text-xs font-bold text-white line-clamp-1 group-hover:text-teal-400 transition-colors">
                            {lead.organizationName}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-400 line-clamp-1 mb-2">
                          {lead.productInterest}
                        </p>

                        <div className="flex items-center justify-between text-[10px] mb-2 font-mono">
                          <span className="text-amber-400 font-semibold">
                            ${lead.estimatedValue.toLocaleString()}
                          </span>
                          <span className="text-indigo-300 font-semibold">
                            {lead.conversionProbability}% win prob
                          </span>
                        </div>

                        {/* Assigned Rep or Next Action */}
                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                          {rep ? (
                            <span className="text-slate-300 flex items-center gap-1">
                              <img src={rep.avatar} alt={rep.name} className="w-4 h-4 rounded-full" />
                              <span className="truncate max-w-[80px]">{rep.name.split(' ')[0]}</span>
                            </span>
                          ) : (
                            <span className="text-teal-400 text-[10px]">+ Unassigned</span>
                          )}

                          {col.stage !== 'Won' && (
                            <button
                              onClick={(e) => handleNextStage(lead, e)}
                              title="Advance to next sales stage"
                              className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white hover:bg-teal-500 hover:text-slate-950 transition-all ml-auto"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                      </div>
                    );
                  })}

                  {colLeads.length === 0 && (
                    <div className="text-center py-6 text-slate-600 text-[11px] italic">
                      No accounts in this stage
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* Analytics View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Chart 1: Lead Source Effectiveness */}
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-white mb-3 flex items-center justify-between">
              <span>Lead Source Ingestion Effectiveness</span>
              <span className="text-[10px] text-teal-400 font-mono">Channel Conversion</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Medical Conferences & Symposia</span>
                  <span className="text-emerald-400 font-bold font-mono">88% Qualified</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: '88%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Inbound Hospital Portal</span>
                  <span className="text-teal-400 font-bold font-mono">82% Qualified</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-teal-400 h-full rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Scientific Webinars & Protocol Downloads</span>
                  <span className="text-cyan-400 font-bold font-mono">74% Qualified</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyan-400 h-full rounded-full" style={{ width: '74%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Field Rep Inbound Beats</span>
                  <span className="text-indigo-400 font-bold font-mono">68% Qualified</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-400 h-full rounded-full" style={{ width: '68%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Digital Media & Ads</span>
                  <span className="text-amber-400 font-bold font-mono">54% Qualified</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full rounded-full" style={{ width: '54%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 2: Territory Wise Quota & Pipeline */}
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-white mb-3 flex items-center justify-between">
              <span>Territory Pipeline Value</span>
              <span className="text-[10px] text-cyan-400 font-mono">Pan-India</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white">Bengaluru & South Zone</h4>
                  <p className="text-[10px] text-slate-400">Oncology & Interventional Cardiology</p>
                </div>
                <span className="text-teal-400 font-mono font-bold text-sm">$350,000</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white">Delhi NCR & North Zone</h4>
                  <p className="text-[10px] text-slate-400">Apex Institutes & Genomics</p>
                </div>
                <span className="text-teal-400 font-mono font-bold text-sm">$280,000</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white">Mumbai & Western Zone</h4>
                  <p className="text-[10px] text-slate-400">Diagnostic Hubs & Corporate Hospitals</p>
                </div>
                <span className="text-teal-400 font-mono font-bold text-sm">$190,000</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white">Hyderabad & Telangana Hub</h4>
                  <p className="text-[10px] text-slate-400">Biologics & Vaccine Logistics</p>
                </div>
                <span className="text-teal-400 font-mono font-bold text-sm">$95,000</span>
              </div>
            </div>
          </div>

          {/* Chart 3: Stalled Opportunities Alert Radar */}
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-white mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-rose-400">
                <ShieldAlert className="w-4 h-4" />
                Stalled Opportunities & At-Risk Deals
              </span>
              <span className="text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">
                Action Required
              </span>
            </h3>

            <div className="space-y-2.5">
              {leads.filter(l => l.stalledWarning || l.conversionProbability < 50).map(l => (
                <div key={l.id} className="p-3 rounded-lg bg-rose-950/10 border border-rose-500/20 text-xs">
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-white">{l.organizationName}</h5>
                    <span className="text-rose-400 font-mono font-semibold">{l.conversionProbability}%</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Last touched: {l.lastInteractionDate} • Reason: No follow-up response in 14 days
                  </p>
                  <button
                    onClick={() => onOpenCopilot(l)}
                    className="mt-2 text-[10px] px-2.5 py-1 rounded bg-teal-500 text-slate-950 font-bold hover:bg-teal-400 transition-all flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" /> Generate AI Reactivation Pitch
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
