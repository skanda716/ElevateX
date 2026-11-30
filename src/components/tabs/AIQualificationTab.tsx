import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  Sliders, 
  CheckCircle2, 
  HelpCircle, 
  Layers, 
  TrendingUp, 
  Award,
  ArrowRight
} from 'lucide-react';
import { Lead } from '../../types';
import { ExplainableScoreCard } from '../ExplainableScoreCard';

interface AIQualificationTabProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onOpenCopilot: (lead: Lead) => void;
}

export const AIQualificationTab: React.FC<AIQualificationTabProps> = ({
  leads,
  onSelectLead,
  onOpenCopilot
}) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id || '');
  
  // Interactive Scoring Engine Weight Configurator
  const [orgTypeWeight, setOrgTypeWeight] = useState(25);
  const [productFitWeight, setProductFitWeight] = useState(25);
  const [intentWeight, setIntentWeight] = useState(20);
  const [engagementWeight, setEngagementWeight] = useState(15);
  const [territoryWeight, setTerritoryWeight] = useState(15);

  const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900/90 via-teal-950/20 to-slate-900/90 relative overflow-hidden">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold mb-3">
            <BrainCircuit className="w-3.5 h-3.5" />
            Module 2 • Life Sciences AI Scoring & Explainable AI (XAI)
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Predictive Lead Qualification & Scoring Engine
          </h2>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Multi-factor scoring algorithms evaluate hospital bed counts, JCI/NABH accreditations, clinical trial involvement, KOL seniority, and purchase timeline velocity to separate high-converting institutional buyers from casual inquiries.
          </p>
        </div>
      </div>

      {/* Main Grid: Left Configurator / Matrix, Right Explainability Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Weights + Leads List (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Interactive Weight Configurator Card */}
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Sliders className="w-4 h-4 text-teal-400" />
                <span>Configurable Business Weight Parameters (Total: 100%)</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                Live Re-weighting
              </span>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Organization Type & Clinical Accreditation (NABH/JCI):</span>
                  <span className="font-mono text-teal-400 font-bold">{orgTypeWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="40" 
                  value={orgTypeWeight} 
                  onChange={(e) => setOrgTypeWeight(Number(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 h-1.5 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Therapeutic Synergy & Product Interest Fit:</span>
                  <span className="font-mono text-teal-400 font-bold">{productFitWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="40" 
                  value={productFitWeight} 
                  onChange={(e) => setProductFitWeight(Number(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 h-1.5 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Purchase Intent Velocity (Immediate 0-30d vs Budgetary):</span>
                  <span className="font-mono text-teal-400 font-bold">{intentWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="40" 
                  value={intentWeight} 
                  onChange={(e) => setIntentWeight(Number(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 h-1.5 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Engagement Level (Conference Booth, Protocol Downloads):</span>
                  <span className="font-mono text-teal-400 font-bold">{engagementWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="30" 
                  value={engagementWeight} 
                  onChange={(e) => setEngagementWeight(Number(e.target.value))}
                  className="w-full accent-teal-400 bg-slate-800 h-1.5 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Leads Scoring Selector List */}
          <div className="glass-card p-5 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-white mb-3 flex items-center justify-between">
              <span>Select Lead to View Explainable Feature Attribution</span>
              <span className="text-[11px] font-normal text-slate-400">{leads.length} Scored Entities</span>
            </h3>

            <div className="space-y-2.5">
              {leads.map((l) => {
                const isSelected = l.id === selectedLead?.id;
                return (
                  <div
                    key={l.id}
                    onClick={() => setSelectedLeadId(l.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-teal-500 bg-teal-950/20 shadow-sm'
                        : 'border-slate-800/80 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center font-mono font-bold text-teal-400 text-sm border border-slate-700">
                        {l.qualificationScore}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-white">{l.organizationName}</h4>
                          <span className={`px-1.5 py-0.2 text-[9px] font-bold rounded ${
                            l.tier === 'Hot' ? 'bg-emerald-500/20 text-emerald-400' :
                            l.tier === 'Warm' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700 text-slate-300'
                          }`}>
                            {l.tier}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          {l.therapeuticArea} • {l.contactPerson} ({l.designation})
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-indigo-300">
                        {l.conversionProbability}%
                      </span>
                      <p className="text-[10px] text-slate-500">Win Likelihood</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Active Lead's Explainability Card (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {selectedLead && (
            <>
              <ExplainableScoreCard lead={selectedLead} />

              {/* Next Action Box */}
              <div className="p-4 rounded-xl glass-card border border-slate-800 text-xs">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Recommended Action for {selectedLead.organizationName}
                </span>
                <p className="text-slate-200 font-semibold mb-2">
                  {selectedLead.nextBestAction.actionTitle}
                </p>
                <button
                  onClick={() => onOpenCopilot(selectedLead)}
                  className="w-full py-2 rounded-lg bg-teal-500 text-slate-950 font-bold hover:bg-teal-400 transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Launch Copilot Execution
                </button>
              </div>
            </>
          )}
        </div>

      </div>

    </div>
  );
};
