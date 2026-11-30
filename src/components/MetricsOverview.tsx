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
  const qualifiedLeads = leads.filter(l => l.qualificationScore >= 70).length;
  const hotLeads = leads.filter(l => l.tier === 'Hot').length;
  const totalPipelineValue = leads.reduce((acc, curr) => acc + curr.estimatedValue, 0);
  const avgConversionProb = Math.round(
    leads.reduce((acc, curr) => acc + curr.conversionProbability, 0) / (totalLeads || 1)
  );
  const duplicateAlerts = leads.filter(l => l.duplicateAlert?.isDuplicate).length;
  const stalledCount = leads.filter(l => l.stalledWarning).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 my-6">
      
      {/* Metric 1: Total Leads Captured */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Total Ingested Leads</span>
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
        <p className="text-[10px] text-slate-400 mt-1">Across 7 Omnichannels</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-transparent"></div>
      </div>

      {/* Metric 2: AI Qualification Rate */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">AI Qualified Leads</span>
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
            <Target className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">
            {Math.round((qualifiedLeads / (totalLeads || 1)) * 100)}%
          </span>
          <span className="text-[11px] font-medium text-slate-400">
            {hotLeads} Tier-1 Hot
          </span>
        </div>
        <p className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 inline" /> ML Scoring Active
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-transparent"></div>
      </div>

      {/* Metric 3: Avg Assignment Velocity */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Auto-Assign Velocity</span>
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-all">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">3.2m</span>
          <span className="text-[11px] font-semibold text-cyan-400">vs 48h manual</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">Territory & Workload Matched</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent"></div>
      </div>

      {/* Metric 4: Pipeline Value */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Pipeline Opportunity</span>
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition-all">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">
            ${(totalPipelineValue / 1000).toFixed(0)}k
          </span>
          <span className="text-[11px] font-semibold text-amber-400">
            ₹{(totalPipelineValue * 83 / 10000000).toFixed(2)} Cr
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">Expected High Margin</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-transparent"></div>
      </div>

      {/* Metric 5: Conversion Probability */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Win Probability</span>
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-all">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-indigo-300 tracking-tight">{avgConversionProb}%</span>
          <span className="text-[11px] font-medium text-emerald-400">+14% QoQ</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">XGBoost Predictive Model</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-transparent"></div>
      </div>

      {/* Metric 6: Compliance & Duplicate Watch */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 relative overflow-hidden group">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-medium">Guardrails & Alerts</span>
          <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20 transition-all">
            <ShieldAlert className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-white tracking-tight">
            {duplicateAlerts + stalledCount}
          </span>
          <span className="text-[11px] font-semibold text-rose-400">
            {duplicateAlerts} dup / {stalledCount} stall
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">Rep Collision Safeguard</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500 to-transparent"></div>
      </div>

    </div>
  );
};
