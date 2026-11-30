import React from 'react';
import { 
  Sparkles, 
  HelpCircle, 
  CheckCircle, 
  AlertCircle, 
  Info,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { Lead } from '../types';

interface ExplainableScoreCardProps {
  lead: Lead;
}

export const ExplainableScoreCard: React.FC<ExplainableScoreCardProps> = ({ lead }) => {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Hot':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Warm':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default:
        return 'text-slate-400 bg-slate-500/10 border-slate-500/30';
    }
  };

  return (
    <div className="glass-card rounded-xl p-5 border border-slate-800">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">Explainable AI (XAI) Lead Score</h3>
              <span className={`px-2 py-0.5 text-xs font-bold rounded border ${getTierColor(lead.tier)}`}>
                {lead.tier} Priority
              </span>
            </div>
            <p className="text-xs text-slate-400">Scored via Life Sciences Predictive Ensemble v2.8</p>
          </div>
        </div>

        {/* Big Score Dial */}
        <div className="flex items-center gap-3 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
          <div className="text-right">
            <div className="text-2xl font-black text-teal-400 leading-none">
              {lead.qualificationScore}
              <span className="text-xs font-normal text-slate-400">/100</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              Fit Index
            </span>
          </div>
        </div>
      </div>

      {/* Feature Attribution & Shapley Value Breakdown */}
      <div className="mt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            Parameter Feature Attribution Breakdown
          </span>
          <span className="text-[11px] text-slate-400">Weight & Reason</span>
        </div>

        <div className="space-y-3">
          {lead.scoreBreakdown.map((item, idx) => {
            const percentage = Math.round((item.points / item.maxPoints) * 100);
            return (
              <div key={idx} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-1.5">
                    {item.type === 'positive' ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : item.type === 'negative' ? (
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    ) : (
                      <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    )}
                    <span className="font-medium text-slate-200">{item.parameter}</span>
                  </div>
                  <div className="font-mono text-xs">
                    <span className={item.points >= 18 ? 'text-emerald-400 font-bold' : item.points >= 12 ? 'text-amber-400' : 'text-slate-400'}>
                      +{item.points}
                    </span>
                    <span className="text-slate-400">/{item.maxPoints} pts</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.type === 'positive' 
                        ? 'bg-gradient-to-r from-teal-500 to-emerald-400' 
                        : item.type === 'negative'
                        ? 'bg-rose-500'
                        : 'bg-amber-400'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                <p className="text-[11px] text-slate-400 mt-1.5 italic">
                  "{item.reason}"
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Recommendation Summary */}
      <div className="mt-4 p-3 rounded-lg bg-teal-950/20 border border-teal-500/20 text-xs">
        <div className="flex items-center gap-1.5 text-teal-300 font-semibold mb-1">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Conversion Likelihood: {lead.conversionProbability}%</span>
        </div>
        <p className="text-slate-300 text-xs leading-relaxed">
          {lead.aiExecutiveSummary}
        </p>
      </div>

    </div>
  );
};
