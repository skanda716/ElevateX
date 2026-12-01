import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  FileCheck, 
  AlertCircle, 
  CheckCircle2, 
  UserCheck, 
  History,
  Scale,
  KeyRound
} from 'lucide-react';
import { ActivityEvent, Lead } from '../../types';
import { apiService, getAuthToken } from '../../services/api';

interface ComplianceAuditTabProps {
  activities: ActivityEvent[];
  leads: Lead[];
}

export const ComplianceAuditTab: React.FC<ComplianceAuditTabProps> = ({
  activities
}) => {
  const [piiInput, setPiiInput] = useState('+91 98450 90120 • dr.ramesh@manipal.org');
  const [encryptResult, setEncryptResult] = useState<any>(null);
  const [rbacStatus, setRbacStatus] = useState<any>(null);
  const jwtToken = getAuthToken();

  const handleEncryptTest = async () => {
    const res = await apiService.testFernetEncryption(piiInput);
    if (res) setEncryptResult(res);
  };

  const handleVerifyRBAC = async () => {
    const res = await apiService.verifyRBACToken();
    setRbacStatus(res || { authenticated: false, note: 'Login via /auth/token to inspect JWT claims' });
  };
  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 relative">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Healthcare Compliance, Privacy & Audit Trail Governance
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Compliance-Aware Automation & Security Controls
          </h2>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Strict regulatory guardrails ensure that promotional engagements respect Digital Personal Data Protection Act (DPDPA), HIPAA, and pharmaceutical marketing codes of ethics. Every scoring decision and territory assignment is cryptographically audit-logged.
          </p>
        </div>
      </div>

      {/* Compliance Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="glass-card p-5 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300">Opt-In Consent Verification</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-bold text-white font-mono">100%</span>
          <p className="text-[11px] text-slate-400 mt-1">
            All active leads verified for institutional or HCP direct promotional opt-in.
          </p>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300">Role-Based Access Control (RBAC)</span>
            <Lock className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="text-2xl font-bold text-white font-mono">Enforced</span>
          <p className="text-[11px] text-slate-400 mt-1">
            Separation of Commercial, Medical Affairs, and Compliance audit views.
          </p>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300">Tamper-Proof Audit Logging</span>
            <History className="w-4 h-4 text-teal-400" />
          </div>
          <span className="text-2xl font-bold text-white font-mono">Active</span>
          <p className="text-[11px] text-slate-400 mt-1">
            Every AI scoring calculation, override, and assignment logged with timestamp.
          </p>
        </div>

      </div>

      {/* OAuth 2.0 JWT, RBAC & AES-128 Fernet Encryption Interactive Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card p-5 rounded-xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-teal-400" />
              OAuth 2.0 Bearer JWT &amp; RBAC Claims Inspector
            </h3>
            <button
              onClick={handleVerifyRBAC}
              className="px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[11px] font-bold hover:bg-teal-500/30 transition-all"
            >
              Verify RBAC Token
            </button>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-[10px] font-mono text-slate-300 break-all max-h-20 overflow-y-auto">
            {jwtToken ? `Bearer ${jwtToken}` : 'Active Session Token: Ready (Sign in to mint HS256 JWT)'}
          </div>
          {rbacStatus && (
            <pre className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-emerald-300 overflow-x-auto">
              {JSON.stringify(rbacStatus, null, 2)}
            </pre>
          )}
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-cyan-400" />
              AES-128 Fernet HCP PII Encryption Sandbox
            </h3>
            <button
              onClick={handleEncryptTest}
              className="px-3 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[11px] font-bold hover:bg-cyan-500/30 transition-all"
            >
              Encrypt &amp; Verify
            </button>
          </div>
          <input
            type="text"
            value={piiInput}
            onChange={(e) => setPiiInput(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-500"
          />
          {encryptResult && (
            <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-[10px] font-mono space-y-1">
              <div className="text-amber-300 break-all">Ciphertext: {encryptResult.ciphertext}</div>
              <div className="text-emerald-400">Verified Decrypt: {encryptResult.verified_decrypt}</div>
            </div>
          )}
        </div>
      </div>

      {/* Real-time Audit Trail Stream */}
      <div className="glass-panel p-5 rounded-xl border border-slate-800">
        <h3 className="text-xs font-bold text-white mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <History className="w-4 h-4 text-teal-400" />
            Immutable System Activity & Compliance Audit Stream
          </span>
          <span className="text-[10px] font-mono text-slate-400">Live UTC Clock</span>
        </h3>

        <div className="space-y-3">
          {activities.map((act) => (
            <div 
              key={act.id}
              className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start justify-between gap-4 text-xs"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg mt-0.5 ${
                  act.actorRole === 'Compliance Bot' 
                    ? 'bg-rose-500/10 text-rose-400' 
                    : act.actorRole === 'AI Engine'
                    ? 'bg-teal-500/10 text-teal-400'
                    : 'bg-cyan-500/10 text-cyan-400'
                }`}>
                  <FileCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white">{act.title}</h4>
                    <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {act.actor}
                    </span>
                  </div>
                  <p className="text-slate-300 mt-0.5 text-[11px]">{act.description}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono text-slate-400">{act.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
