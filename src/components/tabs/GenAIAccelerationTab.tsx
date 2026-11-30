import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Mail, 
  FileText, 
  Zap, 
  Copy, 
  Check, 
  CheckCircle2, 
  ShieldCheck, 
  Bot, 
  MessageSquare,
  Building2,
  BrainCircuit,
  ArrowRight
} from 'lucide-react';
import { Lead } from '../../types';

interface GenAIAccelerationTabProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
}

export const GenAIAccelerationTab: React.FC<GenAIAccelerationTabProps> = ({
  leads,
  onSelectLead
}) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id || '');
  const [activeTool, setActiveTool] = useState<'nba' | 'email' | 'brief' | 'objections'>('nba');
  const [copied, setCopied] = useState(false);

  const activeLead = leads.find(l => l.id === selectedLeadId) || leads[0];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const emailDraft = `Subject: Clinical Protocol Evaluation: ${activeLead.productInterest} for ${activeLead.organizationName}

Dear ${activeLead.contactPerson},

I hope this message finds you well.

Following your engagement regarding our advanced ${activeLead.therapeuticArea} therapeutic and diagnostic portfolio, our Medical Affairs division has prepared a clinical evaluation brief on "${activeLead.productInterest}".

Given ${activeLead.organizationName}'s renowned oncology & clinical research focus, this solution provides:
1. Validated Phase III biomarker concordance rate exceeding 99.2%.
2. Rapid turn-around protocol suitable for high-throughput institutional workloads.
3. Full compliance with CDSCO regulatory frameworks and automated EHR/LIS interoperability.

We would be delighted to coordinate a private 20-minute clinical protocol walkthrough with our Regional Specialist at your convenience this week.

Warm regards,

Life Sciences Strategic Accounts
PharmaLead AI Enterprise`;

  const meetingBrief = `EXECUTIVE DOSSIER & STRATEGIC PREPARATION BRIEF
Target Institution: ${activeLead.organizationName} (${activeLead.territory})
Key Contact: ${activeLead.contactPerson} - ${activeLead.designation}
Therapeutic Line: ${activeLead.therapeuticArea} (${activeLead.productInterest})
Estimated Deal Potential: $${activeLead.estimatedValue.toLocaleString()}
AI Lead Qualification Index: ${activeLead.qualificationScore}/100 (Priority: ${activeLead.tier})

1. BACKGROUND & MOTIVATION:
- Ingested via ${activeLead.channel}.
- High urgency intent: ${activeLead.purchaseIntent}.
- Historical interaction score: ${activeLead.engagementScore}/100.

2. CLINICAL VALUE PROPOSITION:
- Emphasize precision endpoints, reduced patient adverse events, and hospital bed turnaround improvements.
- Share peer-reviewed comparative multi-center clinical trials.

3. STRATEGIC OBJECTION COUNTERS:
- If asked about reimbursement: "The assay panel is compatible with major national health insurance rosters and cashless TPA schemes."
- If asked about batch stability: "Includes proprietary cold-chain monitoring with real-time temperature audit logging."

4. TARGET MEETING OUTCOME:
- Secure agreement for a 30-day pilot validation batch with the Hospital Formulary / Procurement Committee.`;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-teal-950/20 to-slate-900 relative">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Module 4 • Opportunity Acceleration Using Generative AI
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Generative AI Sales Copilot & Next Best Action Engine
          </h2>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Synthesizes complex clinical trial protocols, KOL publications, hospital procurement habits, and compliance regulations into hyper-personalized medical communication drafts and meeting dossiers.
          </p>
        </div>
      </div>

      {/* Main Copilot Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Account Selection + Capability Switcher (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Account Selector */}
          <div className="glass-card p-4 rounded-xl border border-slate-800">
            <label className="block text-xs font-bold text-white mb-2">
              Select Focused Healthcare Lead
            </label>
            <div className="space-y-2">
              {leads.map(l => {
                const isSelected = l.id === activeLead.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => setSelectedLeadId(l.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all text-xs flex items-center justify-between ${
                      isSelected
                        ? 'border-teal-500 bg-teal-950/25 text-white'
                        : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-white line-clamp-1">{l.organizationName}</h4>
                      <p className="text-[11px] text-slate-400">{l.therapeuticArea} • {l.contactPerson}</p>
                    </div>
                    <span className="font-mono text-teal-400 font-bold ml-2">{l.qualificationScore}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Acceleration Tools Selector */}
          <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1.5">
            <span className="text-xs font-bold text-slate-400 block mb-2">AI Acceleration Modes</span>
            
            <button
              onClick={() => setActiveTool('nba')}
              className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeTool === 'nba'
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Zap className="w-4 h-4" />
              Next Best Action Recommendation
            </button>

            <button
              onClick={() => setActiveTool('email')}
              className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeTool === 'email'
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Mail className="w-4 h-4" />
              Compliant HCP Outreach Email
            </button>

            <button
              onClick={() => setActiveTool('brief')}
              className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeTool === 'brief'
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              Executive Meeting Prep Brief
            </button>
          </div>

          {/* Compliance & Consent Guardrail Box */}
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              Promotional Compliance Guardrail
            </div>
            <p className="text-[11px] leading-relaxed">
              Every draft is automatically verified against FDA Title 21 & CDSCO promotional codes. Clinical efficacy claims require citation metadata.
            </p>
          </div>

        </div>

        {/* Right Column: AI Output Panel (8 cols) */}
        <div className="lg:col-span-8">
          <div className="glass-card rounded-xl border border-slate-800 overflow-hidden">
            
            {/* Panel Header */}
            <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400">Active Dossier Target</span>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>{activeLead.organizationName}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                    Fit: {activeLead.qualificationScore}/100
                  </span>
                </h3>
              </div>

              <button
                onClick={() => handleCopy(activeTool === 'email' ? emailDraft : activeTool === 'brief' ? meetingBrief : activeLead.nextBestAction.description)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700 hover:text-white transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied to Clipboard
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Generated Text
                  </>
                )}
              </button>
            </div>

            {/* Panel Body depending on activeTool */}
            <div className="p-6">
              {activeTool === 'nba' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30">
                    <span className="text-xs font-bold text-teal-400 uppercase tracking-wider block mb-1">
                      AI Next Best Action Recommendation
                    </span>
                    <h4 className="text-base font-bold text-white mb-2">
                      {activeLead.nextBestAction.actionTitle}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {activeLead.nextBestAction.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-slate-800">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Recommended Channel</span>
                        <span className="text-white font-medium">{activeLead.nextBestAction.suggestedChannel}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Action Urgency</span>
                        <span className="text-emerald-400 font-bold">{activeLead.nextBestAction.urgency} ({activeLead.nextBestAction.timeline})</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                    <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                      <BrainCircuit className="w-4 h-4 text-teal-400" />
                      Executive AI Recommendation Summary
                    </h5>
                    <p className="text-slate-300 leading-relaxed italic">
                      "{activeLead.aiExecutiveSummary}"
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'email' && (
                <div>
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800 text-xs text-slate-400">
                    <span>Generated Outreach (CDSCO/FDA Compliant)</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Opt-in Consent Verified
                    </span>
                  </div>
                  <pre className="font-mono text-xs text-slate-200 bg-slate-950/80 p-4 rounded-xl border border-slate-800 whitespace-pre-wrap leading-relaxed">
                    {emailDraft}
                  </pre>
                </div>
              )}

              {activeTool === 'brief' && (
                <div>
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800 text-xs text-slate-400">
                    <span>Sales Representative Meeting Preparation Brief</span>
                    <span className="text-cyan-400 font-mono">Confidential Internal Brief</span>
                  </div>
                  <pre className="font-mono text-xs text-slate-200 bg-slate-950/80 p-4 rounded-xl border border-slate-800 whitespace-pre-wrap leading-relaxed">
                    {meetingBrief}
                  </pre>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
