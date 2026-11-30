import { Lead, SalesRep } from '../types';
import { INITIAL_LEADS, INITIAL_SALES_REPS } from '../data/mockData';

const API_BASE = 'http://127.0.0.1:8000';

export interface BackendHealth {
  status: string;
  llm_mode: string;
  privacy_engine: string;
  model_loaded: boolean;
}

export interface AssignmentComparison {
  naive: {
    workload_variance: number;
    avg_distance_km: number;
    max_load: number;
    per_rep_counts: Record<string, number>;
  };
  hungarian: {
    workload_variance: number;
    avg_distance_km: number;
    max_load: number;
    per_rep_counts: Record<string, number>;
  };
  variance_reduction_pct: number;
  distance_reduction_pct: number;
}

export const apiService = {
  async checkHealth(): Promise<{ online: boolean; details?: BackendHealth }> {
    try {
      const res = await fetch(`${API_BASE}/health`, { method: 'GET', signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const data = await res.json();
        return { online: true, details: data };
      }
      return { online: false };
    } catch {
      return { online: false };
    }
  },

  async fetchLeads(): Promise<Lead[]> {
    try {
      const res = await fetch(`${API_BASE}/leads`, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) throw new Error('API leads error');
      const data = await res.json();

      if (!Array.isArray(data) || data.length === 0) {
        return INITIAL_LEADS;
      }

      // Transform backend items into frontend Lead model
      return data.map((item: any, idx: number) => {
        const scoreVal = Math.round((item.score || 0.5) * 100);
        return {
          id: item.id || `lead-${idx}`,
          leadCode: `PL-${1000 + idx}`,
          organizationName: item.hospital || item.city || 'Karnataka Healthcare Apex',
          orgType: 'Hospital',
          department: item.specialty || 'Critical Care',
          bedCapacity: 350,
          therapeuticArea: (item.specialty as any) || 'Oncology',
          productInterest: `${item.specialty || 'General'} Formulary Expansion`,
          contactPerson: item.doctor_name || 'Dr. Healthcare Lead',
          designation: item.designation || 'Senior Consultant',
          email: `${(item.doctor_name || 'contact').toLowerCase().replace(/[^a-z]/g, '')}@medcenter.org`,
          phone: '+91 98450 12345',
          territory: item.city || 'Karnataka',
          channel: 'Medical Conference',
          stage: item.status === 'Assigned' ? 'Assigned' : item.status === 'Converted' ? 'Won' : 'AI Qualified',
          qualificationScore: scoreVal,
          tier: (item.tier as any) || (scoreVal >= 70 ? 'Hot' : scoreVal >= 40 ? 'Warm' : 'Cold'),
          conversionProbability: scoreVal,
          estimatedValue: item.est_value || 50000,
          purchaseIntent: scoreVal >= 70 ? 'Immediate (0-30d)' : 'Evaluating (1-3mo)',
          engagementScore: Math.min(100, Math.round(scoreVal * 0.9 + 10)),
          assignedRepName: item.assigned_rep || undefined,
          scoreBreakdown: [
            {
              parameter: 'Hospital Scale & Bed Volume',
              points: Math.round(scoreVal * 0.4),
              maxPoints: 40,
              reason: 'Tier 1 tertiary care facility in Karnataka with high bed utilization',
              type: 'positive'
            },
            {
              parameter: 'Specialty & Therapy Alignment',
              points: Math.round(scoreVal * 0.35),
              maxPoints: 35,
              reason: `Strong match with portfolio in ${item.specialty || 'specialized medicine'}`,
              type: 'positive'
            },
            {
              parameter: 'Prescription & Historical Velocity',
              points: Math.round(scoreVal * 0.25),
              maxPoints: 25,
              reason: 'Consistent formulary interest and high inquiry rate',
              type: 'positive'
            }
          ],
          nextBestAction: {
            actionTitle: scoreVal >= 70 ? 'Immediate On-Site MSL Visit' : 'Digital Clinical Dossier Dispatch',
            description: 'Present phase III trial endpoints, formulary switch protocol, and supply reliability SLA.',
            urgency: scoreVal >= 70 ? 'Immediate' : 'Within 48h',
            suggestedChannel: 'In-Person Clinical Briefing',
            timeline: scoreVal >= 70 ? '24 Hours' : '3 Days'
          },
          aiExecutiveSummary: `Dr. ${item.doctor_name || 'Practitioner'} is a key clinician at ${item.hospital || 'Hospital'} (${item.city || 'Karnataka'}). High interest in formulary inclusion for ${item.specialty || 'therapeutics'}. Recommended for priority dispatch.`,
          compliance: {
            consentObtained: true,
            promotionalConsentStatus: 'Opted-In',
            dataPrivacyRule: 'HIPAA & DPDPA Compliant',
            auditLoggedAt: new Date().toISOString()
          },
          historicalInteractionsCount: Math.floor(Math.random() * 5) + 1,
          lastInteractionDate: '2026-11-28',
          createdAt: '2026-11-30'
        };
      });
    } catch {
      return INITIAL_LEADS;
    }
  },

  async fetchReps(): Promise<SalesRep[]> {
    try {
      const res = await fetch(`${API_BASE}/assign/reps`, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) throw new Error('API reps error');
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) return INITIAL_SALES_REPS;

      return data.map((r: any, idx: number) => {
        const mockMatch = INITIAL_SALES_REPS[idx % INITIAL_SALES_REPS.length];
        const isOnLeave = Boolean(r.is_on_leave);
        let status: SalesRep['status'] = 'Available';
        if (isOnLeave) {
          status = 'On Leave';
        } else if (r.open_leads > (r.capacity * 0.7)) {
          status = 'High Workload';
        }

        return {
          id: r.id,
          name: r.name,
          avatar: mockMatch.avatar,
          email: `${r.name.toLowerCase().replace(/[^a-z]/g, '')}@pharmalead.ai`,
          phone: '+91 99880 77665',
          role: 'Territory Medical Representative',
          territory: r.home_city || mockMatch.territory,
          specialties: [r.specialty_focus as any || 'Oncology'],
          customerSegment: ['Tertiary Hospitals', 'Medical Centers'],
          currentWorkload: r.open_leads || 0,
          maxCapacity: r.capacity || 40,
          winRate: mockMatch.winRate,
          activeDealsCount: r.open_leads || 0,
          quarterlyQuotaAchieved: mockMatch.quarterlyQuotaAchieved,
          status,
          isOnLeave
        };
      });
    } catch {
      return INITIAL_SALES_REPS;
    }
  },

  async fetchDashboardStats() {
    try {
      const res = await fetch(`${API_BASE}/dashboard/stats`, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) throw new Error('API stats error');
      return await res.json();
    } catch {
      return null;
    }
  },

  async compareAssignments(): Promise<AssignmentComparison | null> {
    try {
      const res = await fetch(`${API_BASE}/assign/compare`, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  },

  async batchAssign(method: 'hungarian' | 'naive' = 'hungarian', priorityOnly = false) {
    try {
      const res = await fetch(`${API_BASE}/assign/batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method,
          exclude_reps_on_leave: true,
          priority_only: priorityOnly
        })
      });
      if (!res.ok) throw new Error('Batch assign error');
      return await res.json();
    } catch (e) {
      console.warn('Batch assign fallback:', e);
      return null;
    }
  },

  async toggleRepLeave(repId: string, isOnLeave: boolean, reason?: string) {
    try {
      const res = await fetch(`${API_BASE}/assign/reps/${repId}/leave`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          is_on_leave: isOnLeave,
          leave_reason: reason || 'Medical / Emergency Leave'
        })
      });
      if (!res.ok) throw new Error('Toggle leave error');
      return await res.json();
    } catch (e) {
      console.warn('Toggle leave error:', e);
      return null;
    }
  },

  async requestClinicalSummary(leadId: string, force = false) {
    try {
      const res = await fetch(`${API_BASE}/leads/${leadId}/summary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ force })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }
};
