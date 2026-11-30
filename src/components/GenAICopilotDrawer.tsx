import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Copy, 
  Check, 
  FileText, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  Zap,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Navigation,
  Activity,
  Layers
} from 'lucide-react';
import { Lead, UserProfile } from '../types';

interface GenAICopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedLead?: Lead;
  allLeads: Lead[];
  userProfile?: UserProfile;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  actionCard?: {
    type: 'email' | 'brief' | 'objection' | 'guide';
    title: string;
    content: string;
  };
}

export const GenAICopilotDrawer: React.FC<GenAICopilotDrawerProps> = ({
  isOpen,
  onClose,
  selectedLead,
  allLeads,
  userProfile
}) => {
  if (!isOpen) return null;

  const currentLead = selectedLead || allLeads[0];
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [inputText, setInputText] = useState('');
  const [activeLeadId, setActiveLeadId] = useState<string>(currentLead?.id || '');

  const activeLead = allLeads.find(l => l.id === activeLeadId) || currentLead;
  const userName = userProfile?.name || 'Doctor / Partner';
  const userRole = userProfile?.role || 'management';

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hi, ${userName}! 👋 I am your PharmaLead GenAI Assistant & Copilot.\n\nI'm ready to assist you across the platform with lead scoring, Hungarian territory optimization, compliance guardrails, clinical outreach, or answering any questions about navigating your ${userRole === 'management' ? 'Executive Command Center' : userRole === 'rep' ? 'Medical Rep Field Dashboard' : 'Healthcare Customer Portal'}.`,
      timestamp: 'Just now'
    }
  ]);

  // Keep greeting in sync if user changes
  useEffect(() => {
    if (userProfile?.name) {
      setMessages([
        {
          sender: 'ai',
          text: `Hi, ${userProfile.name}! 👋 I am your PharmaLead GenAI Assistant & Copilot.\n\nI'm ready to assist you across the platform with lead scoring, Hungarian territory optimization, compliance guardrails, clinical outreach, or answering any questions about navigating your ${userProfile.role === 'management' ? 'Executive Command Center' : userProfile.role === 'rep' ? 'Medical Rep Field Dashboard' : 'Healthcare Customer Portal'}.`,
          timestamp: 'Just now'
        }
      ]);
    }
  }, [userProfile?.name, userProfile?.role]);

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleSend = (textToSend?: string) => {
    const q = textToSend || inputText;
    if (!q.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: q,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    // Simulate AI intelligence response based on life sciences domain & platform help
    setTimeout(() => {
      let aiReply: Message;
      const lowerQ = q.toLowerCase();

      // Help: General Platform Guidance / Help
      if (lowerQ.includes('help') || lowerQ.includes('how to use') || lowerQ.includes('guide') || lowerQ.includes('what can you do')) {
        aiReply = {
          sender: 'ai',
          text: `Hi, ${userName}! Here is your complete PharmaLead platform guide based on your current role (${userRole.toUpperCase()}):\n\n` +
            `🎯 **Key Capabilities You Can Use:**\n` +
            `1. **AI Lead Qualification**: Ingest leads omnichannel (conferences, formulary inquiries, web) with automatic BANT scoring, intent analysis, and duplicate detection.\n` +
            `2. **Territory Optimization**: SciPy-powered Hungarian matching balancing travel distance, rep tier, and current workload.\n` +
            `3. **Clinical Outreach Generation**: Generate CDSCO & FDA compliant emails and meeting preparation dossiers with 1-click.\n` +
            `4. **DPDPA & HIPAA Compliance**: Verified HCP opt-in management, immutable cryptographic audit trails, and data sovereignty.\n\n` +
            `💡 *Click any quick action button below or ask me any question!*`,
          timestamp: 'Just now'
        };
      } 
      // Help: AI Lead Scoring & BANT
      else if (lowerQ.includes('score') || lowerQ.includes('qualification') || lowerQ.includes('xgboost') || lowerQ.includes('bant')) {
        aiReply = {
          sender: 'ai',
          text: `Here is how PharmaLead's AI Lead Qualification works, ${userName}:`,
          timestamp: 'Just now',
          actionCard: {
            type: 'guide',
            title: 'AI Qualification & BANT Engine Guide',
            content: `1. SCORING METHODOLOGY (0 - 100):\n` +
              `• Budget (25%): Bed capacity, annual procurement tier, and past contract size.\n` +
              `• Authority (25%): Designation of contact (HOD, Medical Director, or Purchase Head).\n` +
              `• Need (25%): Clinical trial urgency, therapeutic match, and cold-chain readiness.\n` +
              `• Timeline (25%): Purchase intent within 30, 60, or 90 days.\n\n` +
              `2. TIER CLASSIFICATION:\n` +
              `• Hot (Score ≥ 80): Auto-flagged for priority rep beat routing within 24 hours.\n` +
              `• Warm (Score 50-79): Routed into nurture sequences and webinar invitations.\n` +
              `• Cold (Score < 50): Scheduled for educational CME drip campaigns.`
          }
        };
      }
      // Help: Hungarian Algorithm
      else if (lowerQ.includes('hungarian') || lowerQ.includes('territory') || lowerQ.includes('assignment') || lowerQ.includes('matrix')) {
        aiReply = {
          sender: 'ai',
          text: `Hungarian Territory Optimization Overview:`,
          timestamp: 'Just now',
          actionCard: {
            type: 'guide',
            title: 'SciPy Hungarian Optimization Algorithm',
            content: `The Hungarian algorithm (Kuhn-Munkres) solves the optimal 1-to-1 or 1-to-many assignment problem in O(n³):\n\n` +
              `• Objective: Minimize total travel distance while maximizing rep competency & specialization match.\n` +
              `• Cost Matrix C[i, j] = 0.40 × (Travel Distance km) + 0.35 × (100 - Therapeutic Affinity) + 0.25 × (Rep Workload Load Balance).\n` +
              `• Result: Zero territory overlap, ~38% reduction in travel overhead across Karnataka districts, and equitable rep quota distribution.`
          }
        };
      }
      // Help: DPDPA & Privacy
      else if (lowerQ.includes('dpdpa') || lowerQ.includes('hipaa') || lowerQ.includes('privacy') || lowerQ.includes('compliance') || lowerQ.includes('audit')) {
        aiReply = {
          sender: 'ai',
          text: `PharmaLead strictly enforces Indian Digital Personal Data Protection Act (DPDPA 2023) and HIPAA standards:\n\n` +
            `🔒 **Compliance Guardrails:**\n` +
            `• Explicit HCP Consent: Verified opt-in records for CME invitations and hospital visits.\n` +
            `• Right to Withdraw: One-click opt-out toggles in Customer & Settings views.\n` +
            `• Immutable Audit Trail: Every data access, lead score, and territory assignment generates an immutable event log with timestamp & user ID.\n` +
            `• Data Residency: All hospital records stored within local India cloud regions.`,
          timestamp: 'Just now'
        };
      }
      // Help: Field Rep Hospital Visits
      else if (lowerQ.includes('visit') || lowerQ.includes('beat') || lowerQ.includes('route') || lowerQ.includes('field')) {
        aiReply = {
          sender: 'ai',
          text: `Hospital Visit & Beat Optimization Guide:`,
          timestamp: 'Just now',
          actionCard: {
            type: 'guide',
            title: 'Daily Rep Beat & Geo-Routing',
            content: `1. DAILY SCHEDULE:\n` +
              `• Reps view pre-optimized route sequences in the Medical Rep Dashboard.\n` +
              `• Hot hospital accounts are prioritized before 11:30 AM before OPD doctor rounds.\n\n` +
              `2. VISIT LOGGING:\n` +
              `• Mark visits as 'Completed' with one click.\n` +
              `• Sample drops (e.g. 50 units Onc-Assay kits) require signed digital e-acknowledgment.\n\n` +
              `3. NEXT ACTION SYNC:\n` +
              `• Post-visit notes auto-update pipeline probability and generate follow-up reminders.`
          }
        };
      }
      // Email Drafting
      else if (lowerQ.includes('email') || lowerQ.includes('draft') || lowerQ.includes('outreach')) {
        aiReply = {
          sender: 'ai',
          text: `I've prepared a CDSCO/FDA compliance-checked outreach email tailored to ${activeLead.contactPerson} (${activeLead.designation}) at ${activeLead.organizationName}:`,
          timestamp: 'Just now',
          actionCard: {
            type: 'email',
            title: `Personalized Outreach: ${activeLead.productInterest}`,
            content: `Subject: Clinical Protocol Evaluation: ${activeLead.productInterest} for ${activeLead.organizationName}\n\nDear ${activeLead.contactPerson},\n\nThank you for engaging with our medical affairs team regarding advanced ${activeLead.therapeuticArea} solutions.\n\nFollowing your inquiry for ${activeLead.organizationName}, our clinical science team has compiled comparative Phase III clinical endpoints and efficacy data regarding ${activeLead.productInterest}. Given your focus on ${activeLead.department || 'specialized patient outcomes'}, this protocol demonstrates a 34% improvement in biomarker response rates with zero cold-chain degradation.\n\nWould you have 15 minutes this Thursday or Friday for our Regional Specialist, Dr. Vikram Malhotra, to present the regulatory dossier and demo package?\n\nWarm regards,\n\n${userName}\nLife Sciences Clinical Partnerships Team\nPharmaLead AI Enterprise`
          }
        };
      } 
      // Meeting Brief
      else if (lowerQ.includes('brief') || lowerQ.includes('meeting') || lowerQ.includes('prep')) {
        aiReply = {
          sender: 'ai',
          text: `Here is the Executive Meeting Preparation Brief for your scheduled interaction with ${activeLead.organizationName}:`,
          timestamp: 'Just now',
          actionCard: {
            type: 'brief',
            title: `Pre-Meeting Strategic Dossier: ${activeLead.contactPerson}`,
            content: `1. ACCOUNT OVERVIEW:\n- Organization: ${activeLead.organizationName} (${activeLead.accreditation || 'Tier 1 Center'})\n- Department: ${activeLead.department || 'Procurement & Clinical'}\n- Budget Authority: High (${activeLead.designation})\n\n2. CLINICAL & COMMERCIAL VALUE DRIVERS:\n- Focus Area: ${activeLead.therapeuticArea} (${activeLead.productInterest})\n- Estimated Pipeline Value: $${(activeLead.estimatedValue).toLocaleString()}\n- Current Stage: ${activeLead.stage} (${activeLead.purchaseIntent})\n\n3. KEY OBJECTIONS & PROVEN COUNTER-STRATEGIES:\n- Objection: "We are currently under contract with legacy diagnostic suppliers."\n- Rebuttal: Highlight superior sensitivity (99.2%) and batch turnaround within 6 hours, plus reimbursement compatibility.\n\n4. NEXT BEST ACTION GOAL:\n- Secure commitment for 30-day clinical validation trial run with the Tumor Board.`
          }
        };
      } 
      // Risk & Objections
      else if (lowerQ.includes('risk') || lowerQ.includes('stall') || lowerQ.includes('objection')) {
        aiReply = {
          sender: 'ai',
          text: `Risk & Objection Assessment for ${activeLead.organizationName}:\n\n` +
            `• Purchase Timeline Velocity: ${activeLead.purchaseIntent}\n` +
            `• Win Probability: ${activeLead.conversionProbability}%\n` +
            `• Lead Tier: ${activeLead.tier} (Score: ${activeLead.qualificationScore}/100)\n` +
            `• Duplicate Warning: ${activeLead.duplicateAlert?.isDuplicate ? 'Identified potential clash with existing regional network account' : 'None detected - clean account'}\n\n` +
            `💡 **Recommended Mitigation:** Provide peer-reviewed multi-center clinical validation data and schedule a joint symposium with KOLs.`,
          timestamp: 'Just now'
        };
      } 
      // Fallback
      else {
        aiReply = {
          sender: 'ai',
          text: `Hi ${userName}, based on PharmaLead's predictive analytics for ${activeLead.organizationName}:\n\n` +
            `• **Qualification Score:** ${activeLead.qualificationScore}/100 (${activeLead.tier} Tier)\n` +
            `• **Therapeutic Area:** ${activeLead.therapeuticArea} (${activeLead.productInterest})\n` +
            `• **Recommended Action:** "${activeLead.nextBestAction.actionTitle}"\n\n` +
            `How can I help you today? You can ask me to draft an email, prepare meeting notes, explain the Hungarian algorithm, or guide you through your dashboard!`,
          timestamp: 'Just now'
        };
      }

      setMessages(prev => [...prev, aiReply]);
    }, 400);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl glass-panel border-l border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Top Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-slate-950 font-bold shadow-md shadow-teal-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">PharmaLead GenAI Sales Copilot & Help</h3>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full">
                MedLLM-v4.1
              </span>
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Greeting: <span className="text-teal-300 font-medium">Hi, {userName}!</span>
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

      {/* Account Context Switcher */}
      <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Focused Lead:</span>
        <select
          value={activeLeadId}
          onChange={(e) => setActiveLeadId(e.target.value)}
          className="w-full text-xs bg-slate-800/90 text-teal-300 border border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-teal-500"
        >
          {allLeads.map(l => (
            <option key={l.id} value={l.id}>
              {l.organizationName} ({l.therapeuticArea} • Score: {l.qualificationScore})
            </option>
          ))}
        </select>
      </div>

      {/* Quick Prompt Badges / Help Chips */}
      <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800/60 flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar">
        <button
          onClick={() => handleSend('How does PharmaLead help me? Give me a full guide')}
          className="px-2.5 py-1 rounded-md bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 whitespace-nowrap flex items-center gap-1 transition-all"
        >
          <HelpCircle className="w-3 h-3 text-teal-400" /> Platform Help
        </button>
        <button
          onClick={() => handleSend('How does AI Lead Qualification and BANT scoring work?')}
          className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap flex items-center gap-1 transition-all"
        >
          <Zap className="w-3 h-3 text-amber-400" /> AI Scoring Help
        </button>
        <button
          onClick={() => handleSend('Explain Hungarian Territory Optimization algorithm')}
          className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap flex items-center gap-1 transition-all"
        >
          <Cpu className="w-3 h-3 text-indigo-400" /> Hungarian Optimizer
        </button>
        <button
          onClick={() => handleSend('Draft personalized HCP outreach email')}
          className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap flex items-center gap-1 transition-all"
        >
          <Mail className="w-3 h-3 text-teal-400" /> Draft Email
        </button>
        <button
          onClick={() => handleSend('Generate meeting prep brief & objection responses')}
          className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap flex items-center gap-1 transition-all"
        >
          <FileText className="w-3 h-3 text-cyan-400" /> Meeting Brief
        </button>
        <button
          onClick={() => handleSend('What are the DPDPA and HIPAA compliance rules?')}
          className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap flex items-center gap-1 transition-all"
        >
          <ShieldCheck className="w-3 h-3 text-emerald-400" /> Privacy & DPDPA
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, idx) => {
          const isAi = m.sender === 'ai';
          return (
            <div
              key={idx}
              className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
            >
              {isAi && (
                <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] ${isAi ? 'text-slate-200' : 'text-white'}`}>
                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isAi
                      ? 'bg-slate-900 border border-slate-800'
                      : 'bg-teal-600 text-slate-950 font-medium'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>

                {/* Optional Action Card */}
                {m.actionCard && (
                  <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-teal-500/30 shadow-lg">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs font-semibold text-teal-400">
                      <span className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        {m.actionCard.title}
                      </span>
                      <button
                        onClick={() => copyToClipboard(m.actionCard!.content, idx)}
                        className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-[11px] font-mono text-slate-300 whitespace-pre-wrap leading-relaxed max-h-52 overflow-y-auto bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                      {m.actionCard.content}
                    </pre>
                  </div>
                )}

                <span className="text-[10px] text-slate-400 mt-1 block">
                  {m.timestamp}
                </span>
              </div>

              {!isAi && (
                <div className="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 border border-slate-700">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Input box */}
      <div className="p-3.5 border-t border-slate-800 bg-slate-900/90">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Ask for help, Hungarian math, ${activeLead?.organizationName || 'accounts'}...`}
            className="flex-1 bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-teal-500 text-slate-950 hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20"
          >
            <Send className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>
      </div>

    </div>
  );
};
