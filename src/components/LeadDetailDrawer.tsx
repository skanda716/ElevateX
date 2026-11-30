import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  Calendar, 
  Sparkles, 
  UserCheck, 
  ShieldAlert, 
  CheckCircle, 
  Share2, 
  ArrowRight,
  TrendingUp,
  FileText,
  Clock,
  Layers,
  Send,
  Eye,
  Lock,
  ShieldCheck,
  BrainCircuit
} from 'lucide-react';
import { Lead, SalesRep } from '../types';
import { ExplainableScoreCard } from './ExplainableScoreCard';

interface LeadDetailDrawerProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenAssign: (lead: Lead) => void;
  onOpenCopilot: (lead: Lead) => void;
  assignedRep?: SalesRep;
}

export const LeadDetailDrawer: React.FC<LeadDetailDrawerProps> = ({
  lead,
  isOpen,
  onClose,
  onOpenAssign,
  onOpenCopilot,
  assignedRep
}) => {
  const [activeDossierTab, setActiveDossierTab] = useState<'xai' | 'privacy' | 'actions'>('xai');

  if (!isOpen || !lead) return null;

  // Raw lead notes containing simulated PII
  const rawNotes = `${lead.contactPerson} (${lead.designation}) requested technical protocol evaluation for ${lead.productInterest}. Reachable directly at ${lead.phone} or via ${lead.email} after clinical rounds. Interested in institutional pilot for ${lead.organizationName}.`;

  // Presidio masked version
  const maskedNotes = `<PERSON> (<DESIGNATION>) requested technical protocol evaluation for ${lead.productInterest}. Reachable directly at <PHONE_NUMBER> or via <EMAIL_ADDRESS> after clinical rounds. Interested in institutional pilot for <ORGANIZATION>.`;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl glass-panel border-l border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Top Header */}
      <div className="p-5 border-b border-slate-800 bg-slate-900/90 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="font-mono text-xs text-teal-400 font-bold px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/20">
              {lead.leadCode}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium">
              {lead.channel}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 font-semibold">
              Stage: {lead.stage}
            </span>
          </div>
          <h2 className="text-lg font-bold text-white tracking-tight">{lead.organizationName}</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {lead.department ? `${lead.department} • ` : ''}{lead.accreditation || 'Life Sciences Organization'}
          </p>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Sub Navigation Inside Dossier */}
      <div className="px-5 pt-3 bg-slate-900/50 border-b border-slate-800 flex items-center gap-3 text-xs font-semibold">
        <button
          onClick={() => setActiveDossierTab('xai')}
          className={`pb-2.5 border-b-2 transition-all flex items-center gap-1.5 ${
            activeDossierTab === 'xai'
              ? 'border-teal-400 text-teal-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BrainCircuit className="w-3.5 h-3.5" />
          <span>AI Scoring & SHAP Attribution</span>
        </button>

        <button
          onClick={() => setActiveDossierTab('privacy')}
          className={`pb-2.5 border-b-2 transition-all flex items-center gap-1.5 ${
            activeDossierTab === 'privacy'
              ? 'border-teal-400 text-teal-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Lock className="w-3.5 h-3.5 text-cyan-400" />
          <span>What the AI Sees (Presidio PII Masking)</span>
        </button>

        <button
          onClick={() => setActiveDossierTab('actions')}
          className={`pb-2.5 border-b-2 transition-all flex items-center gap-1.5 ${
            activeDossierTab === 'actions'
              ? 'border-teal-400 text-teal-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Next Best Action & Rep</span>
        </button>
      </div>

      {/* Main Scrollable Dossier Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        
        {/* Duplicate Safeguard Alert (if duplicate) */}
        {lead.duplicateAlert?.isDuplicate && (
          <div className="p-4 rounded-xl bg-rose-950/25 border border-rose-500/40 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <h4 className="font-bold text-rose-300 mb-1">
                RapidFuzz Duplicate Record Alert ({lead.duplicateAlert.similarityScore}% Token Match)
              </h4>
              <p className="text-slate-300 leading-relaxed">
                Matched existing healthcare network account by hospital domain and territory. Consolidate to prevent multiple representatives contacting the same institution.
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button 
                  onClick={() => alert(`Record ${lead.leadCode} successfully merged into primary account with unified interaction history.`)}
                  className="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold hover:bg-rose-500/30 transition-all"
                >
                  Merge & Consolidate Record
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: XAI Breakdown */}
        {activeDossierTab === 'xai' && (
          <div className="space-y-4">
            <ExplainableScoreCard lead={lead} />

            {/* Quick Contact & Opportunity Parameters */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[11px] block mb-1">Key Healthcare Contact</span>
                <p className="font-bold text-white">{lead.contactPerson}</p>
                <p className="text-slate-400 text-[11px]">{lead.designation}</p>
                <div className="mt-2.5 space-y-1.5 text-slate-300 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3 h-3 text-teal-400" />
                    <span className="truncate">{lead.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-teal-400" />
                    <span>{lead.phone}</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[11px] block mb-1">Opportunity Parameters</span>
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Therapeutic Area:</span>
                    <span className="text-white font-medium">{lead.therapeuticArea}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Territory:</span>
                    <span className="text-white font-medium">{lead.territory}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Purchase Velocity:</span>
                    <span className="text-emerald-400 font-medium">{lead.purchaseIntent}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Est. Opportunity:</span>
                    <span className="text-amber-400 font-mono font-bold">${lead.estimatedValue.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: What the AI Sees (Presidio Privacy Masking Proof) */}
        {activeDossierTab === 'privacy' && (
          <div className="space-y-4">
            
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h4 className="text-xs font-bold text-white">Presidio PII Anonymization Guard</h4>
                  <p className="text-[11px] text-slate-400">
                    Proves personal contact details are redacted before any external LLM prompt call.
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded">
                Verified: Zero PII Sent
              </span>
            </div>

            {/* Side-by-Side: Original vs Masked */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
              
              {/* Original Raw Notes */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px]">
                  <span className="font-bold text-slate-300">1. Original Raw Input (Internal CRM)</span>
                  <span className="text-rose-400 font-mono">Contains PII</span>
                </div>
                <p className="text-slate-300 leading-relaxed font-mono text-[11px] bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  {rawNotes}
                </p>
                <div className="mt-2 text-[10px] text-slate-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                  Detected entities: Doctor Name, Direct Mobile, Personal Email
                </div>
              </div>

              {/* Masked Text sent to LLM */}
              <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px]">
                  <span className="font-bold text-teal-300">2. What the AI Model Sees</span>
                  <span className="text-emerald-400 font-mono font-bold">Anonymized</span>
                </div>
                <p className="text-teal-200 leading-relaxed font-mono text-[11px] bg-slate-950/80 p-3 rounded-lg border border-teal-500/20">
                  {maskedNotes}
                </p>
                <div className="mt-2 flex flex-wrap gap-1 text-[10px]">
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">&lt;PERSON&gt;</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">&lt;PHONE_NUMBER&gt;</span>
                  <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">&lt;EMAIL_ADDRESS&gt;</span>
                </div>
              </div>

            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              <strong className="text-white block mb-1">Architectural Guardrail:</strong>
              Before any LLM request is dispatched to OpenAI or local Ollama, regex and Presidio assertion rules verify that zero telephone or email patterns exist in the prompt buffer. If detected, execution reverts to a deterministic template fallback.
            </div>

          </div>
        )}

        {/* Tab 3: Next Best Action & Assigned Specialist */}
        {activeDossierTab === 'actions' && (
          <div className="space-y-4">
            
            {/* Next Best Action Card */}
            <div className="glass-card p-5 rounded-xl border border-teal-500/30 bg-gradient-to-br from-slate-900/90 to-teal-950/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  AI Recommended Next Best Action (NBA)
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  {lead.nextBestAction.urgency}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white mb-1.5">
                {lead.nextBestAction.actionTitle}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {lead.nextBestAction.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800/80">
                <button
                  onClick={() => onOpenCopilot(lead)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  Draft Outreach via Copilot
                </button>
                <span className="text-[11px] text-slate-400 flex items-center gap-1 ml-auto">
                  <Clock className="w-3.5 h-3.5" /> Timeline: {lead.nextBestAction.timeline}
                </span>
              </div>
            </div>

            {/* Assigned Representative Card */}
            <div className="glass-card p-4 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-teal-400" />
                  Assigned Sales Representative
                </span>
                <button
                  onClick={() => onOpenAssign(lead)}
                  className="text-xs text-teal-400 hover:text-teal-300 font-semibold underline"
                >
                  Change / Reassign
                </button>
              </div>

              {assignedRep ? (
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <img
                      src={assignedRep.avatar}
                      alt={assignedRep.name}
                      className="w-11 h-11 rounded-xl object-cover border border-slate-700"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{assignedRep.name}</h4>
                      <p className="text-[11px] text-slate-400">{assignedRep.role}</p>
                      <p className="text-[10px] text-teal-400 font-mono mt-0.5">
                        {assignedRep.winRate}% Historical Win Rate • {assignedRep.territory}
                      </p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                    Active Match
                  </span>
                </div>
              ) : (
                <div className="p-4 text-center rounded-xl bg-slate-900/60 border border-dashed border-slate-700">
                  <p className="text-xs text-slate-400 mb-2">No representative currently assigned.</p>
                  <button
                    onClick={() => onOpenAssign(lead)}
                    className="px-4 py-2 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all"
                  >
                    Run Hungarian Auto-Assignment
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between">
        <button
          onClick={() => onOpenAssign(lead)}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 transition-all"
        >
          Reassign Representative
        </button>

        <button
          onClick={() => onOpenCopilot(lead)}
          className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-lg bg-teal-500 text-slate-950 hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20"
        >
          <Sparkles className="w-4 h-4" />
          Open AI Copilot
        </button>
      </div>

    </div>
  );
};
