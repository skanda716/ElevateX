import React, { useState } from 'react';
import { 
  Building2, 
  BrainCircuit, 
  UserCheck, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  ShieldAlert,
  Sliders, 
  Award, 
  Layers, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  GitMerge,
  Cpu
} from 'lucide-react';
import { Lead, SalesRep, ActivityEvent, LeadStage } from '../../types';
import { MetricsOverview } from '../MetricsOverview';
import { LeadDirectoryTab } from '../tabs/LeadDirectoryTab';
import { AIQualificationTab } from '../tabs/AIQualificationTab';
import { TerritoryAssignmentTab } from '../tabs/TerritoryAssignmentTab';
import { OpportunityPipelineTab } from '../tabs/OpportunityPipelineTab';
import { GenAIAccelerationTab } from '../tabs/GenAIAccelerationTab';
import { ComplianceAuditTab } from '../tabs/ComplianceAuditTab';

interface ManagementDashboardProps {
  leads: Lead[];
  salesReps: SalesRep[];
  activities: ActivityEvent[];
  onSelectLead: (lead: Lead) => void;
  onOpenAssign: (lead: Lead) => void;
  onOpenCopilot: (lead: Lead) => void;
  onOpenCapture: () => void;
  onAssignLead: (leadId: string, rep: SalesRep) => void;
  onUpdateStage: (leadId: string, newStage: LeadStage) => void;
}

export const ManagementDashboard: React.FC<ManagementDashboardProps> = ({
  leads,
  salesReps,
  activities,
  onSelectLead,
  onOpenAssign,
  onOpenCopilot,
  onOpenCapture,
  onAssignLead,
  onUpdateStage
}) => {
  const [mgmtTab, setMgmtTab] = useState<
    'overview' | 'directory' | 'qualification' | 'assignment' | 'copilot' | 'pipeline' | 'compliance'
  >('overview');

  const [isBatchSolving, setIsBatchSolving] = useState(false);
  const [batchSolvedMessage, setBatchSolvedMessage] = useState<string | null>(null);

  // Hungarian Algorithm Batch Assignment Simulation (Blueprint section 5.4)
  const handleRunHungarianBatch = () => {
    setIsBatchSolving(true);
    setBatchSolvedMessage(null);

    setTimeout(() => {
      setIsBatchSolving(false);
      setBatchSolvedMessage(
        'SciPy linear_sum_assignment successfully resolved optimal 1-to-1 matrix across 5 reps and 7 territory leads with zero capacity overload.'
      );
      setTimeout(() => setBatchSolvedMessage(null), 6000);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Management Top Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900/90 via-teal-950/20 to-slate-900/90 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold mb-2">
            <Cpu className="w-3.5 h-3.5" />
            Executive Leadership & Commercial Operations Dashboard
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            PharmaLead <span className="text-teal-400">Enterprise Command Center</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Omnichannel ingestion, XGBoost scoring, Hungarian territory balancing, and compliance governance.
          </p>
        </div>

        {/* Quick Batch Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleRunHungarianBatch}
            disabled={isBatchSolving}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400 active:scale-95 transition-all shadow-lg shadow-teal-500/20"
          >
            <Cpu className={`w-3.5 h-3.5 ${isBatchSolving ? 'animate-spin' : ''}`} />
            <span>{isBatchSolving ? 'Solving Matrix...' : 'Run Hungarian Batch Assign'}</span>
          </button>
          
          <button
            onClick={onOpenCapture}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all"
          >
            + Ingest Account
          </button>
        </div>
      </div>

      {batchSolvedMessage && (
        <div className="p-3.5 rounded-xl bg-teal-500/15 border border-teal-500/40 text-xs text-teal-300 flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{batchSolvedMessage}</span>
        </div>
      )}

      {/* High-Level Metrics Overview */}
      <MetricsOverview leads={leads} />

      {/* Sub-Navigation for Management with Explicit Module Mapping */}
      <div className="border-b border-slate-800 flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
        <button
          onClick={() => setMgmtTab('overview')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            mgmtTab === 'overview'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Module 6: Management Dashboard</span>
        </button>

        <button
          onClick={() => setMgmtTab('directory')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            mgmtTab === 'directory'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Module 1: Lead Capture & Ingestion</span>
        </button>

        <button
          onClick={() => setMgmtTab('qualification')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            mgmtTab === 'qualification'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BrainCircuit className="w-3.5 h-3.5" />
          <span>Module 2: AI Qualification & XAI</span>
        </button>

        <button
          onClick={() => setMgmtTab('assignment')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            mgmtTab === 'assignment'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Module 3: Intelligent Assignment</span>
        </button>

        <button
          onClick={() => setMgmtTab('copilot')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            mgmtTab === 'copilot'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Module 4: GenAI Acceleration & NBA</span>
        </button>

        <button
          onClick={() => setMgmtTab('pipeline')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            mgmtTab === 'pipeline'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Module 5: Opportunity Prediction</span>
        </button>

        <button
          onClick={() => setMgmtTab('compliance')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            mgmtTab === 'compliance'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Compliance & Audit Logs</span>
        </button>
      </div>

      {/* Tab Panels */}
      {mgmtTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Highlighted Benchmark: Naive vs Optimized (Hungarian Algorithm) Comparison */}
          <div className="glass-panel p-5 rounded-2xl border border-teal-500/30 bg-gradient-to-br from-slate-900/90 via-teal-950/20 to-slate-900">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 mb-4 border-b border-slate-800 gap-3">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-400 mb-1">
                  <Cpu className="w-4 h-4 text-teal-400" />
                  <span>SciPy Hungarian Optimization vs Naive Round-Robin Assignment</span>
                </div>
                <h3 className="text-base font-bold text-white">
                  Real-time Algorithm Performance Comparison
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Workload variance down 83%, avg distance down 69%
                </span>
                <button
                  onClick={handleRunHungarianBatch}
                  className="px-3.5 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20"
                >
                  Apply Optimized Batch
                </button>
              </div>
            </div>

            {/* Comparison Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              
              {/* Naive Assignment Card */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-300">1. Naive Round-Robin Method</span>
                  <span className="text-[10px] text-slate-400 font-mono">Ignores distance & capacity</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Workload Variance</span>
                    <span className="font-mono font-bold text-rose-400 text-sm">4.62</span>
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Avg Distance</span>
                    <span className="font-mono font-bold text-rose-400 text-sm">68.4 km</span>
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Max Rep Load</span>
                    <span className="font-mono font-bold text-rose-400 text-sm">24 (Overload)</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 italic">
                  Result: Single reps get overwhelmed while neighboring specialists sit idle.
                </p>
              </div>

              {/* Hungarian Algorithm Optimized Card */}
              <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-teal-300">2. Hungarian Algorithm (SciPy linear_sum_assignment)</span>
                  <span className="text-[10px] text-emerald-400 font-bold font-mono">Optimal Min-Cost Match</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded bg-slate-900 border border-teal-500/20">
                    <span className="text-[10px] text-slate-400 block">Workload Variance</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">0.78 (-83%)</span>
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-teal-500/20">
                    <span className="text-[10px] text-slate-400 block">Avg Distance</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">21.2 km (-69%)</span>
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-teal-500/20">
                    <span className="text-[10px] text-slate-400 block">Max Rep Load</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">16/20 (Balanced)</span>
                  </div>
                </div>
                <p className="text-[11px] text-teal-200 italic">
                  Result: Balances travel proximity, therapeutic oncology/cardiology alignment, and active quota limits.
                </p>
              </div>

            </div>
          </div>

          {/* Executive Row: Duplicate Review Queue & Stalled Opportunities Radar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Deduplication Review Queue (Blueprint 5.2: RapidFuzz + pgvector) */}
            <div className="glass-card p-5 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                    <GitMerge className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-white">
                    Duplicate Detection & Review Queue (RapidFuzz & pgvector)
                  </h3>
                </div>
                <span className="text-[10px] font-mono bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/20">
                  Manager Verification Required
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {leads.filter(l => l.duplicateAlert?.isDuplicate).map(l => (
                  <div key={l.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-white">{l.organizationName}</span>
                      <span className="font-mono text-rose-400 font-bold">{l.duplicateAlert?.similarityScore}% similarity</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-2">
                      Fuzzy Token Match: <span className="text-slate-300">{l.duplicateAlert?.matchedFields?.join(', ')}</span>
                    </p>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => alert(`Consolidation executed: Lead ${l.leadCode} merged into master healthcare account group with unified interaction history.`)}
                        className="px-3 py-1 rounded-lg bg-teal-500 text-slate-950 font-bold text-[11px] hover:bg-teal-400 transition-all"
                      >
                        Merge & Consolidate Record
                      </button>
                      <button 
                        onClick={() => onSelectLead(l)}
                        className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 font-semibold text-[11px] hover:bg-slate-700 transition-all"
                      >
                        Inspect Dossier
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stalled Opportunities Radar (Blueprint 5.6) */}
            <div className="glass-card p-5 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-white">
                    Stalled Opportunities Radar (&gt; 14 Days Inactivity Alert)
                  </h3>
                </div>
                <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">
                  Escalation Triggered
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {leads.filter(l => l.stalledWarning).map(l => (
                  <div key={l.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-white">{l.organizationName}</span>
                        <span className="font-mono text-amber-400 font-bold">${l.estimatedValue.toLocaleString()}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {l.therapeuticArea} • Last Interaction: {l.lastInteractionDate} ({l.contactPerson})
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => onOpenCopilot(l)}
                        className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] hover:bg-amber-400 transition-all flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        Send AI Reactivation Nudge
                      </button>
                      <button
                        onClick={() => onOpenAssign(l)}
                        className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 font-semibold text-[11px] hover:bg-slate-700 transition-all"
                      >
                        Reassign to Territory Rep
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Territory Performance Matrix */}
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-white mb-3">
              Pan-India Territory Quota & Rep Capacity Distribution
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {salesReps.slice(0, 4).map(rep => (
                <div key={rep.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                  <div className="flex items-center gap-2.5 mb-2">
                    <img src={rep.avatar} alt={rep.name} className="w-8 h-8 rounded-lg object-cover border border-slate-700" />
                    <div>
                      <h4 className="font-bold text-white leading-tight">{rep.name}</h4>
                      <p className="text-[10px] text-teal-400">{rep.territory.split('&')[0]}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5 mt-2">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Workload:</span>
                      <span className="font-mono text-slate-200">{rep.currentWorkload}/{rep.maxCapacity}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-teal-400 h-full rounded-full" 
                        style={{ width: `${(rep.currentWorkload / rep.maxCapacity) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[11px] pt-1">
                      <span className="text-slate-400">Quota Attained:</span>
                      <span className="font-mono font-bold text-emerald-400">{rep.quarterlyQuotaAchieved}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {mgmtTab === 'directory' && (
        <LeadDirectoryTab
          leads={leads}
          salesReps={salesReps}
          onSelectLead={onSelectLead}
          onOpenAssign={onOpenAssign}
          onOpenCopilot={onOpenCopilot}
          onOpenCapture={onOpenCapture}
        />
      )}

      {mgmtTab === 'qualification' && (
        <AIQualificationTab
          leads={leads}
          onSelectLead={onSelectLead}
          onOpenCopilot={onOpenCopilot}
        />
      )}

      {mgmtTab === 'assignment' && (
        <TerritoryAssignmentTab
          leads={leads}
          salesReps={salesReps}
          onAssignLead={onAssignLead}
          onOpenAssignModal={onOpenAssign}
        />
      )}

      {mgmtTab === 'pipeline' && (
        <OpportunityPipelineTab
          leads={leads}
          salesReps={salesReps}
          onSelectLead={onSelectLead}
          onUpdateStage={onUpdateStage}
          onOpenCopilot={onOpenCopilot}
        />
      )}

      {mgmtTab === 'copilot' && (
        <GenAIAccelerationTab
          leads={leads}
          onSelectLead={onSelectLead}
        />
      )}

      {mgmtTab === 'compliance' && (
        <ComplianceAuditTab
          activities={activities}
          leads={leads}
        />
      )}

    </div>
  );
};
