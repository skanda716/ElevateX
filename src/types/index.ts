export type OrgType = 'Hospital' | 'Diagnostic Lab' | 'Clinic' | 'Pharma Distributor' | 'Research Institution' | 'Healthcare System';

export type TherapeuticArea = 'Oncology' | 'Cardiology' | 'Diagnostics & Genomics' | 'Vaccines & Biologics' | 'Neurology' | 'Rare Diseases';

export type LeadChannel = 'Medical Conference' | 'Digital Campaign' | 'Field Rep Inbound' | 'Distributor Network' | 'Webinar & Scientific' | 'Business Card / OCR' | 'Inbound Portal';

export type LeadStage = 'Capture' | 'Enriched' | 'AI Qualified' | 'Assigned' | 'Clinical Discussion' | 'Proposal' | 'Won' | 'Disqualified';

export type LeadTier = 'Hot' | 'Warm' | 'Cold';

export type UserRole = 'management' | 'rep' | 'customer';

export type AppTheme = 'dark' | 'light';

export type AppLanguage =
  | 'en'
  | 'hi'
  | 'kn'
  | 'ta'
  | 'te'
  | 'ml'
  | 'mr'
  | 'gu'
  | 'bn'
  | 'pa'
  | 'or'
  | 'as'
  | 'ur'
  | 'kok'
  | 'ks'
  | 'mai'
  | 'mni'
  | 'ne'
  | 'brx'
  | 'doi'
  | 'sat'
  | 'sd'
  | 'sa';

export interface UserProfile {
  role: UserRole;
  name: string;
  title: string;
  email: string;
  phone: string;
  organizationOrTerritory: string;
  specialtiesOrDepartment: string;
  accountCode?: string;
}

export type ManagementTab =
  | 'overview'
  | 'directory'
  | 'qualification'
  | 'assignment'
  | 'pipeline'
  | 'copilot'
  | 'analytics'
  | 'compliance';

export type RepTab = 'accounts' | 'route' | 'copilot' | 'performance';

export type CustomerTab = 'requests' | 'clinical_docs' | 'consent';

export interface ScoreBreakdownItem {
  parameter: string;
  points: number;
  maxPoints: number;
  reason: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface SalesRep {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  role: string;
  territory: string;
  specialties: TherapeuticArea[];
  customerSegment: string[];
  currentWorkload: number;
  maxCapacity: number;
  winRate: number;
  activeDealsCount: number;
  quarterlyQuotaAchieved: number;
  status: 'Available' | 'High Workload' | 'On Field' | 'On Leave';
  isOnLeave?: boolean;
}

export interface Lead {
  id: string;
  leadCode: string;
  organizationName: string;
  orgType: OrgType;
  department?: string;
  accreditation?: string;
  bedCapacity?: number;
  therapeuticArea: TherapeuticArea;
  productInterest: string;
  contactPerson: string;
  designation: string;
  email: string;
  phone: string;
  territory: string;
  channel: LeadChannel;
  stage: LeadStage;
  qualificationScore: number;
  tier: LeadTier;
  conversionProbability: number;
  estimatedValue: number;
  purchaseIntent: 'Immediate (0-30d)' | 'Evaluating (1-3mo)' | 'Budgetary (3-6mo)' | 'General Inquiry';
  engagementScore: number;
  assignedRepId?: string;
  assignedRepName?: string;
  duplicateAlert?: {
    isDuplicate: boolean;
    existingLeadId?: string;
    similarityScore?: number;
    matchedFields?: string[];
  };
  scoreBreakdown: ScoreBreakdownItem[];
  nextBestAction: {
    actionTitle: string;
    description: string;
    urgency: 'Immediate' | 'Within 48h' | 'Routine';
    suggestedChannel: 'In-Person Clinical Briefing' | 'Product Demo' | 'Scientific Whitepaper' | 'Commercial Quotation' | 'Executive Call';
    timeline: string;
  };
  aiExecutiveSummary: string;
  compliance: {
    consentObtained: boolean;
    promotionalConsentStatus: 'Opted-In' | 'Pending Verification' | 'Institutional Consent';
    dataPrivacyRule: 'HIPAA & DPDPA Compliant' | 'Audited';
    auditLoggedAt: string;
  };
  historicalInteractionsCount: number;
  lastInteractionDate: string;
  createdAt: string;
  stalledWarning?: boolean;
}

export interface ActivityEvent {
  id: string;
  leadId: string;
  timestamp: string;
  title: string;
  description: string;
  actor: string;
  actorRole: 'AI Engine' | 'Sales Manager' | 'Field Rep' | 'Compliance Bot';
  type: 'score' | 'assignment' | 'nba' | 'enrichment' | 'email' | 'compliance';
}

export interface CustomerInquiry {
  id: string;
  leadId: string;
  organizationName: string;
  requesterName: string;
  requestType: 'Clinical Protocol Demo' | 'Diagnostic Kit Evaluation' | 'Commercial Quotation' | 'Phase III Regulatory Dossier';
  therapeuticArea: TherapeuticArea;
  productTarget: string;
  urgency: 'Immediate' | 'Standard' | 'Exploratory';
  status: 'In Review by Medical Affairs' | 'Assigned to Specialist' | 'Demo Confirmed' | 'Fulfilled';
  submittedDate: string;
  assignedRepName: string;
  notes: string;
}

export interface RepVisitTask {
  id: string;
  leadId: string;
  organizationName: string;
  contactPerson: string;
  designation: string;
  department: string;
  territory: string;
  timeSlot: string;
  purpose: string;
  priority: 'Urgent' | 'High' | 'Normal';
  productDiscussion: string;
  completed: boolean;
  notes: string;
}
