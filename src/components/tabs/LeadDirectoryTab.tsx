import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  UserCheck, 
  Sparkles, 
  ShieldAlert, 
  MapPin, 
  Building2, 
  Layers,
  ArrowUpDown,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Lead, OrgType, TherapeuticArea, LeadTier, SalesRep } from '../../types';

interface LeadDirectoryTabProps {
  leads: Lead[];
  salesReps: SalesRep[];
  onSelectLead: (lead: Lead) => void;
  onOpenAssign: (lead: Lead) => void;
  onOpenCopilot: (lead: Lead) => void;
  onOpenCapture: () => void;
}

export const LeadDirectoryTab: React.FC<LeadDirectoryTabProps> = ({
  leads,
  salesReps,
  onSelectLead,
  onOpenAssign,
  onOpenCopilot,
  onOpenCapture
}) => {
  const [selectedTherapy, setSelectedTherapy] = useState<string>('All');
  const [selectedTerritory, setSelectedTerritory] = useState<string>('All');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [selectedOrgType, setSelectedOrgType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter leads
  const filteredLeads = leads.filter(lead => {
    if (selectedTherapy !== 'All' && lead.therapeuticArea !== selectedTherapy) return false;
    if (selectedTerritory !== 'All' && !lead.territory.includes(selectedTerritory)) return false;
    if (selectedTier !== 'All' && lead.tier !== selectedTier) return false;
    if (selectedOrgType !== 'All' && lead.orgType !== selectedOrgType) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        lead.organizationName.toLowerCase().includes(q) ||
        lead.contactPerson.toLowerCase().includes(q) ||
        lead.productInterest.toLowerCase().includes(q) ||
        lead.territory.toLowerCase().includes(q) ||
        lead.leadCode.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getTierBadge = (tier: LeadTier) => {
    switch (tier) {
      case 'Hot':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Warm':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-4">
      
      {/* Top Filter Bar */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads by hospital, HCP, product, territory..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Therapeutic Area */}
          <select
            value={selectedTherapy}
            onChange={(e) => setSelectedTherapy(e.target.value)}
            className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
          >
            <option value="All">All Therapeutic Areas</option>
            <option value="Oncology">Oncology</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Diagnostics & Genomics">Diagnostics & Genomics</option>
            <option value="Vaccines & Biologics">Vaccines & Biologics</option>
            <option value="Neurology">Neurology</option>
          </select>

          {/* Territory */}
          <select
            value={selectedTerritory}
            onChange={(e) => setSelectedTerritory(e.target.value)}
            className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
          >
            <option value="All">All Territories</option>
            <option value="Bengaluru">Bengaluru & South</option>
            <option value="Mumbai">Mumbai & West</option>
            <option value="Delhi">Delhi NCR & North</option>
            <option value="Hyderabad">Hyderabad & Telangana</option>
            <option value="Kolkata">Kolkata & East</option>
          </select>

          {/* Tier */}
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
          >
            <option value="All">All Tiers</option>
            <option value="Hot">Hot Tier (Score ≥ 80)</option>
            <option value="Warm">Warm Tier (Score 65-79)</option>
            <option value="Cold">Cold Tier (Score &lt; 65)</option>
          </select>

          <button
            onClick={onOpenCapture}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400 transition-all"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            New Ingestion
          </button>
        </div>

      </div>

      {/* Leads Table */}
      <div className="glass-panel rounded-xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            
            {/* Table Head */}
            <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Organization & Contact</th>
                <th className="py-3 px-4">Therapeutic Area & Product</th>
                <th className="py-3 px-4">Territory</th>
                <th className="py-3 px-4 text-center">AI Fit Score</th>
                <th className="py-3 px-4 text-center">Win Prob</th>
                <th className="py-3 px-4">Opportunity</th>
                <th className="py-3 px-4">Assigned Rep</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-slate-800/60">
              {filteredLeads.map((lead) => {
                const assignedRep = salesReps.find(r => r.id === lead.assignedRepId);

                return (
                  <tr 
                    key={lead.id}
                    className="hover:bg-slate-900/60 transition-colors group cursor-pointer"
                    onClick={() => onSelectLead(lead)}
                  >
                    
                    {/* Organization & Contact */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-start gap-2.5">
                        <div className="p-2 rounded-lg bg-slate-800/80 text-teal-400 border border-slate-700/80 mt-0.5">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-white text-xs group-hover:text-teal-400 transition-colors">
                              {lead.organizationName}
                            </span>
                            {lead.duplicateAlert?.isDuplicate && (
                              <span 
                                title="Duplicate entity detected"
                                className="px-1.5 py-0.2 text-[9px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded"
                              >
                                DUP
                              </span>
                            )}
                            {lead.stalledWarning && (
                              <span 
                                title="Opportunity stalled"
                                className="px-1.5 py-0.2 text-[9px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded"
                              >
                                STALLED
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {lead.contactPerson} • <span className="text-slate-500">{lead.designation}</span>
                          </p>
                          <span className="font-mono text-[10px] text-slate-500">{lead.leadCode}</span>
                        </div>
                      </div>
                    </td>

                    {/* Therapeutic Area & Product */}
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        {lead.therapeuticArea}
                      </span>
                      <p className="text-[11px] text-slate-300 mt-1 line-clamp-1 max-w-xs">
                        {lead.productInterest}
                      </p>
                    </td>

                    {/* Territory */}
                    <td className="py-3.5 px-4 text-slate-300">
                      <div className="flex items-center gap-1 text-[11px]">
                        <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span>{lead.territory.split('&')[0]}</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{lead.channel}</span>
                    </td>

                    {/* AI Score */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="text-sm font-black text-teal-400 font-mono">
                          {lead.qualificationScore}
                        </span>
                        <span className={`px-1.5 py-0.2 text-[9px] font-bold rounded border ${getTierBadge(lead.tier)}`}>
                          {lead.tier}
                        </span>
                      </div>
                    </td>

                    {/* Win Prob */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="font-mono text-xs font-bold text-indigo-300">
                          {lead.conversionProbability}%
                        </span>
                        <div className="w-12 bg-slate-800 h-1 rounded-full overflow-hidden mt-1">
                          <div 
                            className="bg-indigo-400 h-full rounded-full" 
                            style={{ width: `${lead.conversionProbability}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>

                    {/* Pipeline Value */}
                    <td className="py-3.5 px-4 font-mono font-semibold text-white">
                      ${lead.estimatedValue.toLocaleString()}
                      <p className="text-[10px] font-normal text-slate-500 font-sans">{lead.purchaseIntent}</p>
                    </td>

                    {/* Assigned Rep */}
                    <td className="py-3.5 px-4">
                      {assignedRep ? (
                        <div className="flex items-center gap-2">
                          <img 
                            src={assignedRep.avatar} 
                            alt={assignedRep.name}
                            className="w-6 h-6 rounded-full object-cover border border-slate-700"
                          />
                          <div>
                            <span className="text-xs font-medium text-slate-200 block leading-tight">
                              {assignedRep.name.split(' ')[0]} {assignedRep.name.split(' ')[1] || ''}
                            </span>
                            <span className="text-[10px] text-teal-400 font-mono">
                              {assignedRep.winRate}% win
                            </span>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenAssign(lead);
                          }}
                          className="px-2 py-1 text-[10px] font-semibold rounded bg-teal-500/10 text-teal-400 border border-teal-500/20 hover:bg-teal-500/20 transition-all"
                        >
                          + Match Rep
                        </button>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onSelectLead(lead)}
                          title="View Lead Dossier & Explainability"
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onOpenAssign(lead)}
                          title="Smart Territory Assignment"
                          className="p-1.5 rounded-lg bg-slate-800 text-teal-400 hover:text-teal-300 hover:bg-slate-700 transition-all"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onOpenCopilot(lead)}
                          title="Execute Next Best Action with GenAI"
                          className="p-1.5 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 transition-all"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-900/80 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Showing {filteredLeads.length} of {leads.length} life sciences accounts</span>
          <span className="text-[11px] text-slate-500">Real-time deduplication & ML scoring active</span>
        </div>

      </div>

    </div>
  );
};
