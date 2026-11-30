import React, { useState } from 'react';
import { 
  X, 
  UserCheck, 
  MapPin, 
  Award, 
  Briefcase, 
  Sparkles, 
  Check, 
  BarChart2, 
  AlertTriangle 
} from 'lucide-react';
import { Lead, SalesRep } from '../types';

interface SmartAssignmentModalProps {
  lead: Lead;
  reps: SalesRep[];
  isOpen: boolean;
  onClose: () => void;
  onAssign: (leadId: string, rep: SalesRep) => void;
}

export const SmartAssignmentModal: React.FC<SmartAssignmentModalProps> = ({
  lead,
  reps,
  isOpen,
  onClose,
  onAssign
}) => {
  if (!isOpen) return null;

  // Calculate recommendation match score for each rep based on:
  // 1. Territory match (+35 pts)
  // 2. Therapeutic specialty match (+35 pts)
  // 3. Workload capacity availability (+20 pts)
  // 4. Rep Win Rate (+10 pts)
  // 5. Exclude reps on leave (score = -999)
  const rankedReps = reps.map(rep => {
    if (rep.isOnLeave || rep.status === 'On Leave') {
      return {
        ...rep,
        matchScore: -1,
        territoryMatch: false,
        specialtyMatch: false
      };
    }

    let score = 0;
    const territoryMatch = rep.territory.toLowerCase().includes(lead.territory.toLowerCase().split('&')[0].trim().toLowerCase());
    if (territoryMatch) score += 35;

    const specialtyMatch = rep.specialties.includes(lead.therapeuticArea);
    if (specialtyMatch) score += 35;

    const capacityRatio = rep.currentWorkload / rep.maxCapacity;
    if (capacityRatio < 0.75) score += 20;
    else if (capacityRatio < 0.9) score += 10;
    else score += 2;

    const winRateContribution = Math.round((rep.winRate / 100) * 10);
    score += winRateContribution;

    return {
      ...rep,
      matchScore: score,
      territoryMatch,
      specialtyMatch
    };
  }).sort((a, b) => b.matchScore - a.matchScore);

  const availableReps = rankedReps.filter(r => r.matchScore >= 0);

  const [selectedRepId, setSelectedRepId] = useState<string>(
    (lead.assignedRepId && availableReps.some(r => r.id === lead.assignedRepId))
      ? lead.assignedRepId
      : availableReps[0]?.id || ''
  );

  const handleConfirm = () => {
    const selected = reps.find(r => r.id === selectedRepId);
    if (selected) {
      onAssign(lead.id, selected);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl glass-panel rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">Smart Territory Representative Assignment</h2>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full">
                  AI Recommendation Active
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Matching <span className="text-white font-medium">{lead.organizationName}</span> ({lead.territory} • {lead.therapeuticArea})
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-5 overflow-y-auto space-y-3.5 flex-1">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>Ranked by Territory, Therapeutic Specialization, and Capacity Load</span>
            <span>Match Confidence</span>
          </div>

          {rankedReps.map((rep, index) => {
            const isSelected = selectedRepId === rep.id;
            const isLeave = rep.isOnLeave || rep.status === 'On Leave';
            const isBestMatch = index === 0 && !isLeave;

            return (
              <div
                key={rep.id}
                onClick={() => {
                  if (!isLeave) setSelectedRepId(rep.id);
                }}
                className={`p-4 rounded-xl border transition-all ${
                  isLeave
                    ? 'border-slate-800/40 bg-slate-950/40 opacity-40 cursor-not-allowed'
                    : isSelected 
                    ? 'border-teal-500 bg-teal-950/20 shadow-md shadow-teal-500/10 cursor-pointer' 
                    : 'border-slate-800/80 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70 cursor-pointer'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  
                  {/* Left: Rep Info */}
                  <div className="flex items-center gap-3.5">
                    <img 
                      src={rep.avatar} 
                      alt={rep.name}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-700" 
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{rep.name}</h4>
                        {isLeave ? (
                          <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-rose-400" /> On Leave (Unavailable)
                          </span>
                        ) : isBestMatch ? (
                          <span className="px-2 py-0.5 text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-teal-400" /> Top AI Recommendation
                          </span>
                        ) : null}
                        {!isLeave && rep.currentWorkload >= rep.maxCapacity - 2 && (
                          <span className="px-1.5 py-0.5 text-[10px] font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> High Load
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{rep.role}</p>

                      {/* Rep Metadata Badges */}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                          <MapPin className="w-3 h-3 text-teal-400" />
                          {rep.territory}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                          <Briefcase className="w-3 h-3 text-cyan-400" />
                          {rep.specialties.join(', ')}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono">
                          <Award className="w-3 h-3" />
                          {rep.winRate}% Win Rate
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Match Score & Radio check */}
                  <div className="text-right flex flex-col items-end justify-between self-stretch">
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        {isLeave ? (
                          <span className="text-sm font-bold text-rose-400">On Leave</span>
                        ) : (
                          <>
                            <span className="text-lg font-black text-teal-400">{rep.matchScore}%</span>
                            <p className="text-[10px] text-slate-400">Match Fit</p>
                          </>
                        )}
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                        isLeave
                          ? 'border-slate-800 bg-slate-900/50 text-transparent'
                          : isSelected 
                          ? 'border-teal-500 bg-teal-500 text-slate-950' 
                          : 'border-slate-700 bg-slate-900'
                      }`}>
                        {isSelected && !isLeave && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>

                    <div className="text-xs text-slate-400 mt-2">
                      Workload: <span className="text-white font-medium">{rep.currentWorkload}/{rep.maxCapacity} active</span>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            Selected representative will receive instant lead dossier & meeting brief via notification.
          </p>
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="px-5 py-2 text-xs font-bold rounded-lg bg-teal-500 text-slate-950 hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20"
            >
              Assign & Notify Representative
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
