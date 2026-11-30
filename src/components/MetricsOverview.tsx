import React from 'react';
import {
  Users,
  Target,
  Clock,
  TrendingUp,
  ShieldAlert,
  Sparkles,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import { Lead } from '../types';

interface MetricsOverviewProps {
  leads: Lead[];
  onFilterByTier?: (tier: string) => void;
}

export const MetricsOverview: React.FC<MetricsOverviewProps> = ({ leads }) => {
  const totalLeads = leads.length;
  const qualifiedLeads = leads.filter(
    l => l.qualificationScore >= 70 && l.stage !== 'Disqualified'
  ).length;
  const unqualifiedLeads = Math.max(0, totalLeads - qualifiedLeads);
  const hotLeads = leads.filter(l => l.tier === 'Hot').length;
  const pendingAssignment = leads.filter(
    l => !l.assignedRepId && l.stage !== 'Disqualified'
  ).length;
  const opportunitiesCreated = leads.filter(l =>
    ['Assigned', 'Clinical Discussion', 'Proposal', 'Won'].includes(l.stage)
  ).length;
  const wonLeads = leads.filter(l => l.stage === 'Won').length;
  const conversionRate = totalLeads
    ? Math.round((wonLeads / totalLeads) * 100)
    : 0;
  const totalPipelineValue = leads.reduce((acc, curr) => acc + curr.estimatedValue, 0);
  const avgConversionProb = Math.round(
    leads.reduce((acc, curr) => acc + curr.conversionProbability, 0) / (totalLeads || 1)
  );
  const duplicateAlerts = leads.filter(l => l.duplicateAlert?.isDuplicate).length;
  const stalledCount = leads.filter(l => l.stalledWarning).length;
  const qualifiedRate = totalLeads ? Math.round((qualifiedLeads / totalLeads) * 100) : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 my-6">

      {/* Metric 1: Total Leads Captured */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Total Leads Captured</span>
          <div className="p-1.5 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-teal-500/20 transition-all">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">{totalLeads}</span>
          <span className="text-[11px] font-semibold text-emerald-400 flex items-center">
            +18% <ArrowUpRight className="w-3 h-3 ml-0.5" />
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">Across Omnichannel Sources</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-transparent"></div>
      </div>

      {/* Metric 2: Qualified vs Unqualified */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Qualified vs Unqualified</span>
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
            <Target className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">
            {qualifiedLeads} <span className="text-sm font-medium text-slate-400">/ {unqualifiedLeads}</span>
          </span>
          <span className="text-[11px] font-semibold text-emerald-400">
            {qualifiedRate}% qual
          </span>
        </div>
        <p className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 inline" /> {hotLeads} High-Priority Leads
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-transparent"></div>
      </div>

      {/* Metric 3: Pending Assignment & Avg Time */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Pending Assignment</span>
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-all">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">{pendingAssignment}</span>
          <span className="text-[11px] font-semibold text-cyan-400">3.2m avg assign</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">AI Routing vs 48h Manual</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent"></div>
      </div>

      {/* Metric 4: Opportunities Created & Pipeline Value */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Opportunities Created</span>
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition-all">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">{opportunitiesCreated}</span>
          <span className="text-[11px] font-semibold text-amber-400">
            ${(totalPipelineValue / 1000).toFixed(0)}k
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">
          ₹{((totalPipelineValue * 83) / 10000000).toFixed(2)} Cr Pipeline
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-transparent"></div>
      </div>

      {/* Metric 5: Conversion Rate & Probability */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Conversion Rate</span>
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-all">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-indigo-300 tracking-tight">{conversionRate}%</span>
          <span className="text-[11px] font-medium text-emerald-400">{avgConversionProb}% AI prob</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">{wonLeads} Won • XGBoost Forecast</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-transparent"></div>
      </div>

      {/* Metric 6: Stalled Opportunities & Duplicates */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Stalled & Guardrails</span>
          <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20 transition-all">
            <ShieldAlert className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">
            {stalledCount}
          </span>
          <span className="text-[11px] font-semibold text-rose-400">
            {stalledCount} stalled • {duplicateAlerts} dup
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">Inactivity & Collision Radar</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500 to-transparent"></div>
      </div>

    </div>
  );
};
