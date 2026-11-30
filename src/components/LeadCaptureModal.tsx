import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  UploadCloud, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Activity, 
  CheckCircle2, 
  FileText,
  ScanLine,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Lead, OrgType, TherapeuticArea, LeadChannel } from '../types';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLeadCaptured: (newLead: Lead) => void;
}

export const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({
  isOpen,
  onClose,
  onLeadCaptured
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'form' | 'ocr'>('form');
  const [isProcessingOCR, setIsProcessingOCR] = useState(false);
  const [ocrSuccess, setOcrSuccess] = useState(false);

  // Form State
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState<OrgType>('Hospital');
  const [department, setDepartment] = useState('');
  const [therapeuticArea, setTherapeuticArea] = useState<TherapeuticArea>('Oncology');
  const [productInterest, setProductInterest] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [designation, setDesignation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [territory, setTerritory] = useState('Bengaluru & South Zone');
  const [channel, setChannel] = useState<LeadChannel>('Medical Conference');
  const [purchaseIntent, setPurchaseIntent] = useState<'Immediate (0-30d)' | 'Evaluating (1-3mo)' | 'Budgetary (3-6mo)' | 'General Inquiry'>('Immediate (0-30d)');
  const [estimatedValue, setEstimatedValue] = useState(110000);
  const [consentChecked, setConsentChecked] = useState(true);

  // Simulate Business Card OCR Extraction
  const handleSimulateOCR = () => {
    setIsProcessingOCR(true);
    setTimeout(() => {
      setOrgName('Tata Memorial Centre - Advanced Centre for Treatment, Research and Education (ACTREC)');
      setOrgType('Hospital');
      setDepartment('Thoracic Oncology & Clinical Pharmacology');
      setTherapeuticArea('Oncology');
      setProductInterest('Targeted EGFR/ALK Dual Tyrosine Kinase Inhibitors');
      setContactPerson('Dr. Kumar Prabhash');
      setDesignation('Professor & Head of Medical Oncology');
      setEmail('k.prabhash@actrec.gov.in');
      setPhone('+91 22 2740 5000');
      setTerritory('Mumbai & Western Zone');
      setChannel('Medical Conference');
      setPurchaseIntent('Immediate (0-30d)');
      setEstimatedValue(175000);

      setIsProcessingOCR(false);
      setOcrSuccess(true);
      setActiveTab('form');
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compute dynamic qualification score based on multi-factor criteria
    let baseScore = 65;
    if (orgType === 'Hospital' || orgType === 'Research Institution') baseScore += 12;
    if (purchaseIntent === 'Immediate (0-30d)') baseScore += 12;
    if (estimatedValue > 100000) baseScore += 6;
    if (designation.toLowerCase().includes('head') || designation.toLowerCase().includes('director') || designation.toLowerCase().includes('professor')) baseScore += 5;

    const computedScore = Math.min(baseScore, 98);
    const tier = computedScore >= 80 ? 'Hot' : computedScore >= 65 ? 'Warm' : 'Cold';
    const convProb = Math.min(Math.round(computedScore * 0.92), 95);

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      leadCode: `LEAD-${therapeuticArea.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      organizationName: orgName || 'Specialty Care Institute',
      orgType,
      department: department || 'Clinical Department',
      accreditation: 'NABH / JCI Accredited',
      therapeuticArea,
      productInterest: productInterest || 'Advanced Therapeutic Line',
      contactPerson: contactPerson || 'Dr. Key Contact',
      designation: designation || 'Chief Medical Officer',
      email: email || 'contact@hospital.org',
      phone: phone || '+91 98000 00000',
      territory,
      channel,
      stage: 'AI Qualified',
      qualificationScore: computedScore,
      tier,
      conversionProbability: convProb,
      estimatedValue: Number(estimatedValue),
      purchaseIntent,
      engagementScore: 88,
      scoreBreakdown: [
        { parameter: 'Organization Fit', points: 25, maxPoints: 25, reason: `${orgType} entity with recognized clinical standard`, type: 'positive' },
        { parameter: 'Therapeutic Alignment', points: 24, maxPoints: 25, reason: `Exact fit with ${therapeuticArea} product catalog`, type: 'positive' },
        { parameter: 'Authority of Contact', points: 18, maxPoints: 20, reason: `${designation} with clinical decision authority`, type: 'positive' },
        { parameter: 'Purchase Velocity', points: 16, maxPoints: 20, reason: `${purchaseIntent} timeframe declared`, type: 'positive' },
        { parameter: 'Territory Coverage', points: 9, maxPoints: 10, reason: `Designated rep beat in ${territory}`, type: 'positive' }
      ],
      nextBestAction: {
        actionTitle: 'Trigger Automated Match & Assign Territory Representative',
        description: `Dispatch comprehensive clinical efficacy kit to ${contactPerson} and alert territory specialist.`,
        urgency: 'Immediate',
        suggestedChannel: 'In-Person Clinical Briefing',
        timeline: 'Within 24 Hours'
      },
      aiExecutiveSummary: `Newly ingested opportunity from ${channel}. ${orgName} seeking ${productInterest}. Assessed as high-potential ${tier} tier prospect with ${convProb}% conversion probability.`,
      compliance: {
        consentObtained: consentChecked,
        promotionalConsentStatus: consentChecked ? 'Opted-In' : 'Pending Verification',
        dataPrivacyRule: 'HIPAA & DPDPA Compliant',
        auditLoggedAt: new Date().toISOString()
      },
      historicalInteractionsCount: 1,
      lastInteractionDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString().split('T')[0]
    };

    onLeadCaptured(newLead);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl glass-panel rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <ScanLine className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">Intelligent Lead Ingestion & Enrichment</h2>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full">
                  Omnichannel Ingestion
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Omnichannel capture with AI auto-enrichment, deduplication check & ML scoring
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

        {/* Tab switch (Form vs OCR Scan) */}
        <div className="px-5 pt-3 bg-slate-900/40 border-b border-slate-800 flex items-center gap-3">
          <button
            onClick={() => setActiveTab('form')}
            className={`pb-2.5 text-xs font-semibold border-b-2 transition-all ${
              activeTab === 'form' 
                ? 'border-teal-400 text-teal-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Structured Lead Form
          </button>
          <button
            onClick={() => setActiveTab('ocr')}
            className={`pb-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'ocr' 
                ? 'border-teal-400 text-teal-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            AI Business Card / Document OCR
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 overflow-y-auto flex-1">
          {activeTab === 'ocr' ? (
            <div className="space-y-4 text-center py-4">
              <div className="border-2 border-dashed border-slate-700 hover:border-teal-500 rounded-2xl p-8 transition-all bg-slate-900/40">
                <div className="w-14 h-14 rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center mx-auto mb-3">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1">
                  Upload Healthcare Delegate Card or Inquiry Form
                </h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
                  AI extracts Hospital name, HCP credentials, Department, Therapeutic interests, and checks duplicate registry in real-time.
                </p>

                <button
                  type="button"
                  onClick={handleSimulateOCR}
                  disabled={isProcessingOCR}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold text-xs hover:from-teal-400 hover:to-cyan-400 active:scale-95 transition-all shadow-lg shadow-teal-500/20 inline-flex items-center gap-2"
                >
                  {isProcessingOCR ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      Extracting Entity & Accreditations with NLP...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Simulate OCR Card Extraction (Tata Memorial ACTREC)
                    </>
                  )}
                </button>
              </div>

              {ocrSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Successfully extracted and auto-populated fields! Switch to form to review.
                </div>
              )}
            </div>
          ) : (
            <form id="leadCaptureForm" onSubmit={handleSubmit} className="space-y-4">
              
              {/* Row 1: Org name & type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Organization / Hospital Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. Manipal Comprehensive Cancer Care"
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Organization Classification *
                  </label>
                  <select
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value as OrgType)}
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                  >
                    <option value="Hospital">Hospital / Tertiary Care Center</option>
                    <option value="Diagnostic Lab">Diagnostic & Pathology Lab</option>
                    <option value="Clinic">Specialty Clinic</option>
                    <option value="Pharma Distributor">Pharma Distributor / Channel Partner</option>
                    <option value="Research Institution">Research Institution / Academic</option>
                    <option value="Healthcare System">Healthcare System / Public Trust</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Department & Therapeutic Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Department / Specialty Wing
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. Medical Oncology & Genomic Medicine"
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Therapeutic Area *
                  </label>
                  <select
                    value={therapeuticArea}
                    onChange={(e) => setTherapeuticArea(e.target.value as TherapeuticArea)}
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                  >
                    <option value="Oncology">Oncology</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Diagnostics & Genomics">Diagnostics & Genomics</option>
                    <option value="Vaccines & Biologics">Vaccines & Biologics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Rare Diseases">Rare Diseases</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Product Interest */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Product / Portfolio Interest *
                </label>
                <input
                  type="text"
                  required
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  placeholder="e.g. Next-Gen Liquid Biopsy Assays & Targeted TKI Inhibitors"
                  className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Row 4: Contact Person & Designation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Contact Person / HCP Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Dr. K. S. Ramesh"
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Designation / Clinical Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Director of Oncology & Tumor Board Chair"
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Row 5: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Work Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ramesh@manipalhospitals.org"
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Phone / Office Direct
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 80 2502 4444"
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Row 6: Territory & Ingestion Channel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Geographic Sales Territory *
                  </label>
                  <select
                    value={territory}
                    onChange={(e) => setTerritory(e.target.value)}
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                  >
                    <option value="Bengaluru & South Zone">Bengaluru & South Zone</option>
                    <option value="Mumbai & Western Zone">Mumbai & Western Zone</option>
                    <option value="Delhi NCR & North Zone">Delhi NCR & North Zone</option>
                    <option value="Hyderabad & Telangana Zone">Hyderabad & Telangana Zone</option>
                    <option value="Kolkata & Eastern Hub">Kolkata & Eastern Hub</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Lead Generation Channel *
                  </label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as LeadChannel)}
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                  >
                    <option value="Medical Conference">Medical Conference / Exhibition</option>
                    <option value="Digital Campaign">Digital Campaign & Scientific Hub</option>
                    <option value="Field Rep Inbound">Field Rep & Key Account Beat</option>
                    <option value="Distributor Network">Distributor & Channel Network</option>
                    <option value="Webinar & Scientific">Webinar & Scientific Engagement</option>
                    <option value="Business Card / OCR">Business Card / OCR Document</option>
                    <option value="Inbound Portal">Inbound Hospital Portal</option>
                  </select>
                </div>
              </div>

              {/* Row 7: Purchase Intent & Estimated Value */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Purchase Intent Velocity
                  </label>
                  <select
                    value={purchaseIntent}
                    onChange={(e) => setPurchaseIntent(e.target.value as any)}
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                  >
                    <option value="Immediate (0-30d)">Immediate (0-30 days, Budget Approved)</option>
                    <option value="Evaluating (1-3mo)">Evaluating (1-3 months, RFP/Committee)</option>
                    <option value="Budgetary (3-6mo)">Budgetary (3-6 months, Fiscal Planning)</option>
                    <option value="General Inquiry">General Inquiry / Information Seeking</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Estimated Deal Opportunity ($ USD)
                  </label>
                  <input
                    type="number"
                    value={estimatedValue}
                    onChange={(e) => setEstimatedValue(Number(e.target.value))}
                    className="w-full text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Compliance & Consent Checkbox */}
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="consentCheck"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 rounded border-slate-700 text-teal-500 focus:ring-teal-500"
                />
                <label htmlFor="consentCheck" className="text-[11px] text-slate-300 cursor-pointer">
                  <span className="font-semibold text-white flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Life Sciences Regulatory & Consent Verification
                  </span>
                  Prospect has provided explicit opt-in consent for promotional and scientific communications in compliance with DPDPA & HIPAA guidelines.
                </label>
              </div>

            </form>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/70 flex items-center justify-between">
          <p className="text-[11px] text-slate-400">
            AI Qualification Engine v2.8 will immediately score, enrich, and rank this lead upon submission.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
            {activeTab === 'form' && (
              <button
                type="submit"
                form="leadCaptureForm"
                className="px-5 py-2 text-xs font-bold rounded-lg bg-teal-500 text-slate-950 hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20"
              >
                Ingest & Run AI Qualification
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
