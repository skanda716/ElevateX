import React, { useState } from 'react';
import { 
  Building2, 
  FileText, 
  Download, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Plus, 
  Send, 
  Sparkles, 
  UserCheck, 
  Phone, 
  Mail,
  FileCheck,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { CustomerInquiry, Lead, TherapeuticArea } from '../../types';
import { INITIAL_CUSTOMER_INQUIRIES } from '../../data/mockData';

interface CustomerPortalDashboardProps {
  onOpenNewInquiry?: () => void;
}

export const CustomerPortalDashboard: React.FC<CustomerPortalDashboardProps> = () => {
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(INITIAL_CUSTOMER_INQUIRIES);
  const [activeTab, setActiveTab] = useState<'requests' | 'clinical_docs' | 'consent'>('requests');
  const [showRequestModal, setShowRequestModal] = useState(false);

  // Form State for new inquiry
  const [productTarget, setProductTarget] = useState('');
  const [requestType, setRequestType] = useState<CustomerInquiry['requestType']>('Clinical Protocol Demo');
  const [therapeuticArea, setTherapeuticArea] = useState<TherapeuticArea>('Oncology');
  const [notes, setNotes] = useState('');

  // Consent Toggles
  const [consentCME, setConsentCME] = useState(true);
  const [consentTrials, setConsentTrials] = useState(true);
  const [consentVisits, setConsentVisits] = useState(true);

  const handleCreateInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const newInq: CustomerInquiry = {
      id: `inq-${Date.now()}`,
      leadId: 'lead-101',
      organizationName: 'Manipal Comprehensive Cancer Center',
      requesterName: 'Dr. K. S. Ramesh',
      requestType,
      therapeuticArea,
      productTarget: productTarget || 'Clinical Assay Solution',
      urgency: 'Immediate',
      status: 'In Review by Medical Affairs',
      submittedDate: new Date().toISOString().split('T')[0],
      assignedRepName: 'Dr. Vikram Malhotra',
      notes: notes || 'Direct inquiry submitted from customer portal'
    };

    setInquiries(prev => [newInq, ...prev]);
    setShowRequestModal(false);
    setProductTarget('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      
      {/* Customer Institution Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-teal-950/20 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">Manipal Comprehensive Cancer Center</h1>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                Institutional Account #MCC-8821
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Dr. K. S. Ramesh • Director of Oncology & Chief Tumor Board (NABH & JCI Accredited)
            </p>
            <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-300">
              <span className="text-emerald-400 flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> DPDPA Institutional Consent Verified
              </span>
            </div>
          </div>
        </div>

        {/* Dedicated Medical Affairs Specialist Contact Card */}
        <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"
            alt="Representative"
            className="w-10 h-10 rounded-xl object-cover border border-slate-700"
          />
          <div className="text-left text-xs">
            <span className="text-[10px] text-teal-400 font-semibold uppercase">Dedicated Medical Specialist</span>
            <h4 className="font-bold text-white">Dr. Vikram Malhotra</h4>
            <p className="text-[11px] text-slate-400">+91 98450 12890</p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="border-b border-slate-800 flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('requests')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            activeTab === 'requests'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Clinical Inquiries & Quotation Requests ({inquiries.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('clinical_docs')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            activeTab === 'clinical_docs'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Scientific Dossiers & Regulatory Clearances</span>
        </button>

        <button
          onClick={() => setActiveTab('consent')}
          className={`flex items-center gap-1.5 py-2.5 px-3.5 border-b-2 rounded-t-lg transition-all whitespace-nowrap ${
            activeTab === 'consent'
              ? 'border-teal-400 text-teal-400 bg-teal-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Consent Preferences & Data Governance</span>
        </button>

        <button
          onClick={() => setShowRequestModal(true)}
          className="ml-auto flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          Submit Clinical Inquiry / Demo
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="glass-panel rounded-xl border border-slate-800 p-5">
            <h3 className="text-xs font-bold text-white mb-3 flex items-center justify-between">
              <span>Active Institutional Clinical Inquiries</span>
              <span className="text-[11px] text-slate-400">Tracked via PharmaLead Automated Response Engine</span>
            </h3>

            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div 
                  key={inq.id}
                  className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{inq.productTarget}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20">
                        {inq.requestType}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {inq.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Therapeutic Area: <span className="text-slate-300 font-medium">{inq.therapeuticArea}</span> • Assigned Specialist: <span className="text-teal-400">{inq.assignedRepName}</span>
                    </p>
                    <p className="text-[11px] text-slate-300 italic">
                      "{inq.notes}"
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[10px] font-mono text-slate-500 block mb-1">
                      Submitted: {inq.submittedDate}
                    </span>
                    <button 
                      onClick={() => alert(`Connecting with ${inq.assignedRepName}... Instant medical affairs callback triggered.`)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 text-[11px] font-semibold transition-all"
                    >
                      Contact Specialist
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'clinical_docs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="glass-card p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded">
                  Clinical Trial Whitepaper
                </span>
                <span className="text-xs text-slate-500">PDF • 4.2 MB</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">
                Phase III Comparative OS/PFS Biomarker Endpoints in NSCLC
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Peer-reviewed multi-center clinical study validating dual EGFR/ALK tyrosine kinase inhibitor concordance in tertiary oncology care.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> CDSCO Form 46 Approved
              </span>
              <button 
                onClick={() => alert('Downloading verified clinical study protocol...')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </div>
          </div>

          <div className="glass-card p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  Regulatory Dossier
                </span>
                <span className="text-xs text-slate-500">PDF • 2.8 MB</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">
                Next-Gen Liquid Biopsy Quality & Cold-Chain Integrity Certificate
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                ISO 15189 compliance audit documentation and continuous temperature log verification for sub-ambient genomic specimen preservation.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> NABL & CAP Compatible
              </span>
              <button 
                onClick={() => alert('Downloading regulatory dossier package...')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </div>
          </div>

        </div>
      )}

      {activeTab === 'consent' && (
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Healthcare Professional Consent & Privacy Preferences (DPDPA 2023)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Control the medical communications, clinical invitations, and representative visits authorized by your department.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <div>
                <h5 className="font-bold text-white">Scientific CME & Webinar Invitations</h5>
                <p className="text-slate-400 text-[11px]">Receive peer-to-peer oncology symposium invites and tumor board recordings.</p>
              </div>
              <input 
                type="checkbox" 
                checked={consentCME} 
                onChange={(e) => setConsentCME(e.target.checked)} 
                className="w-4 h-4 accent-teal-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <div>
                <h5 className="font-bold text-white">Phase III Regulatory & Clinical Trial Alerts</h5>
                <p className="text-slate-400 text-[11px]">Receive instant notification upon CDSCO drug approvals and expanded trial indications.</p>
              </div>
              <input 
                type="checkbox" 
                checked={consentTrials} 
                onChange={(e) => setConsentTrials(e.target.checked)} 
                className="w-4 h-4 accent-teal-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <div>
                <h5 className="font-bold text-white">In-Person Medical Representative Clinical Visits</h5>
                <p className="text-slate-400 text-[11px]">Authorize Dr. Vikram Malhotra to schedule on-site catheter and assay walkthroughs.</p>
              </div>
              <input 
                type="checkbox" 
                checked={consentVisits} 
                onChange={(e) => setConsentVisits(e.target.checked)} 
                className="w-4 h-4 accent-teal-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* New Inquiry Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass-panel w-full max-w-lg rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Submit Clinical Inquiry / Demo Request</h3>
              <button onClick={() => setShowRequestModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateInquiry} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Request Category *</label>
                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                >
                  <option value="Clinical Protocol Demo">Clinical Protocol Demo & Tumor Board Briefing</option>
                  <option value="Diagnostic Kit Evaluation">Diagnostic Kit Evaluation & Sample Assay</option>
                  <option value="Commercial Quotation">Commercial Formulary / Tender Quotation</option>
                  <option value="Phase III Regulatory Dossier">Phase III Regulatory Dossier Request</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Therapeutic Area *</label>
                <select
                  value={therapeuticArea}
                  onChange={(e) => setTherapeuticArea(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                >
                  <option value="Oncology">Oncology</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Diagnostics & Genomics">Diagnostics & Genomics</option>
                  <option value="Vaccines & Biologics">Vaccines & Biologics</option>
                  <option value="Neurology">Neurology</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Specific Product Target / Assay Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Next-Gen Targeted TKI Assays or Bioresorbable Stents"
                  value={productTarget}
                  onChange={(e) => setProductTarget(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Clinical Department Notes</label>
                <textarea
                  rows={3}
                  placeholder="Details regarding your bed capacity, upcoming formulary review, or trial timeline..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white placeholder-slate-500"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="px-4 py-2 rounded-lg text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-teal-500 text-slate-950 font-bold hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20"
                >
                  Submit to Medical Affairs
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
