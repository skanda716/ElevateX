import React from 'react';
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
  Send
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
  if (!isOpen || !lead) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl glass-panel border-l border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Top Header */}
      <div className="p-5 border-b border-slate-800 bg-slate-900/80 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs text-teal-400 font-semibold">{lead.leadCode}</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium">
              {lead.channel}
            </span>
            <span className="text-slate-600">•</span>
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

      {/* Main Scrollable Dossier Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        
        {/* Duplicate Safeguard Alert (if duplicate) */}
        {lead.duplicateAlert?.isDuplicate && (
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <h4 className="font-bold text-rose-300 mb-1">
                Duplicate Record Alert ({lead.duplicateAlert.similarityScore}% Match Detected)
              </h4>
              <p className="text-slate-300 leading-relaxed">
                Our deduplication engine identified common entity domains and territory with existing account group. Consolidate to prevent multiple reps contacting the same institution.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <button className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-semibold hover:bg-rose-500/30 transition-all">
                  Consolidate & Merge Record
                </button>
                <button className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white transition-all">
                  Ignore & Keep Separate
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Explainable AI Scoring Component */}
        <ExplainableScoreCard lead={lead} />

        {/* Next Best Action (Module 4) */}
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
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Execute with AI Copilot
            </button>
            <span className="text-[11px] text-slate-400 flex items-center gap-1 ml-auto">
              <Clock className="w-3.5 h-3.5" /> Timeline: {lead.nextBestAction.timeline}
            </span>
          </div>
        </div>

        {/* Lead Details Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 text-[11px] block mb-1">Key Healthcare Contact</span>
            <p className="font-semibold text-white">{lead.contactPerson}</p>
            <p className="text-slate-400 text-[11px]">{lead.designation}</p>
            <div className="mt-2 space-y-1 text-slate-300 text-[11px]">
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

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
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

        {/* Assigned Representative Card */}
        <div className="glass-card p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-teal-400" />
              Assigned Sales Specialist
            </span>
            <button
              onClick={() => onOpenAssign(lead)}
              className="text-xs text-teal-400 hover:text-teal-300 font-semibold underline"
            >
              Change / Re-assign
            </button>
          </div>

          {assignedRep ? (
            <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <div className="flex items-center gap-3">
                <img
                  src={assignedRep.avatar}
                  alt={assignedRep.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">{assignedRep.name}</h4>
                  <p className="text-[11px] text-slate-400">{assignedRep.role}</p>
                  <p className="text-[10px] text-teal-400 font-mono mt-0.5">
                    {assignedRep.winRate}% Historical Win Rate • {assignedRep.territory}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                  Matched & Assigned
                </span>
              </div>
            </div>
          ) : (
            <div className="p-3 text-center rounded-lg bg-slate-900/60 border border-dashed border-slate-700">
              <p className="text-xs text-slate-400 mb-2">No representative currently assigned.</p>
              <button
                onClick={() => onOpenAssign(lead)}
                className="px-3.5 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all"
              >
                Run AI Auto-Assignment
              </button>
            </div>
          )}
        </div>

        {/* Compliance and Audit Trail */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
          <div className="flex items-center justify-between text-slate-300 mb-2 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              Compliance & Promotional Consent Status
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              {lead.compliance.promotionalConsentStatus}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Audit Stamp: <span className="text-slate-300 font-mono">{lead.compliance.auditLoggedAt}</span>. Compliant with CDSCO, FDA guidelines, and regional healthcare promotional codes.
          </p>
        </div>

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
          Open in AI Sales Copilot
        </button>
      </div>

    </div>
  );
};
