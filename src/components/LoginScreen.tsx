import React, { useState } from 'react';
import { 
  Dna, 
  Users, 
  Briefcase, 
  Building2, 
  Lock, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles,
  KeyRound,
  Eye,
  EyeOff
} from 'lucide-react';
import { UserRole, AppLanguage } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface LoginScreenProps {
  onLogin: (role: UserRole, userEmail?: string) => void;
  language: AppLanguage;
}

interface DemoAccount {
  role: UserRole;
  title: string;
  roleBadge: string;
  name: string;
  email: string;
  org: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  bgGlow: string;
  description: string;
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'management',
    title: 'Executive Management',
    roleBadge: 'Leadership Portal',
    name: 'Dr. Rajesh Rao',
    email: 'rajesh.rao@pharmalead.ai',
    org: 'Pan-India Commercial Operations',
    icon: Users,
    accentColor: 'text-teal-400 border-teal-500/40 bg-teal-500/10',
    bgGlow: 'from-teal-500/20 to-emerald-500/10',
    description: 'Access portfolio analytics, SciPy Hungarian territory balancing, ML lead qualification, and compliance governance.'
  },
  {
    role: 'rep',
    title: 'Medical Representative',
    roleBadge: 'Field Operations',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@pharmalead.ai',
    org: 'Bengaluru South Territory Specialist',
    icon: Briefcase,
    accentColor: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
    bgGlow: 'from-emerald-500/20 to-teal-500/10',
    description: 'Access daily hospital visit route beat, assigned HCP pipeline, pre-meeting detailing dossiers, and quota progress.'
  },
  {
    role: 'customer',
    title: 'Hospital & Customer Portal',
    roleBadge: 'Healthcare Institution',
    name: 'Dr. K. S. Ramesh',
    email: 'ks.ramesh@manipalcancer.org',
    org: 'Manipal Comprehensive Cancer Center',
    icon: Building2,
    accentColor: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
    bgGlow: 'from-cyan-500/20 to-blue-500/10',
    description: 'Submit institutional clinical inquiries, download trial whitepapers, track formulary requests, and manage consent.'
  }
];

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, language }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('management');
  const [email, setEmail] = useState('rajesh.rao@pharmalead.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleSelectRole = (account: DemoAccount) => {
    setSelectedRole(account.role);
    setEmail(account.email);
    setPassword('••••••••••••');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLogin(selectedRole, email);
    }, 450);
  };

  const activeAccount = DEMO_ACCOUNTS.find(a => a.role === selectedRole) || DEMO_ACCOUNTS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-teal-500 selection:text-slate-950 relative overflow-hidden">
      
      {/* Background Decorative Glow Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-slate-950 shadow-xl shadow-teal-500/25">
            <Dna className="w-6 h-6 animate-pulse" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full border-2 border-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white">
                Pharma<span className="text-teal-400">Lead</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-teal-500/10 text-teal-400 border border-teal-500/30 rounded-full">
                AI Platform
              </span>
            </div>
            <p className="text-xs text-slate-400">Intelligent Healthcare Prioritization & Resource Engine</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-400 bg-slate-900/80 px-3.5 py-1.5 rounded-full border border-slate-800">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>DPDPA & HIPAA Compliant Session</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left Side: Persona Selection Cards */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Role-Based Multi-Persona Portal
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Select Your Operational Workspace
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Choose your role below to launch the dedicated dashboard tailored for your daily workflows:
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {DEMO_ACCOUNTS.map((account) => {
              const Icon = account.icon;
              const isSelected = selectedRole === account.role;

              return (
                <div
                  key={account.role}
                  onClick={() => handleSelectRole(account)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${
                    isSelected
                      ? `border-teal-500 bg-slate-900/90 shadow-xl shadow-teal-500/10 ring-1 ring-teal-500/30`
                      : `border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/70 hover:border-slate-700`
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`p-3 rounded-xl border ${account.accentColor} shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-white group-hover:text-teal-300 transition-colors">
                            {account.title}
                          </h3>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60">
                            {account.roleBadge}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-teal-500 text-slate-950 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {account.description}
                      </p>

                      <div className="flex items-center gap-2 mt-2.5 text-[11px] text-slate-400 font-mono">
                        <span className="text-slate-300 font-medium">{account.name}</span>
                        <span>•</span>
                        <span className="text-teal-400/90">{account.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Sign-In Box */}
        <div className="w-full lg:w-1/2 max-w-md mx-auto">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative">
            <div className="pb-5 mb-5 border-b border-slate-800">
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border inline-block mb-2 ${activeAccount.accentColor}`}>
                {activeAccount.title} Sign In
              </span>
              <h2 className="text-lg font-bold text-white">Access Your Workspace</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Authenticating as <span className="text-teal-400 font-semibold">{activeAccount.name}</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Institutional Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
                    placeholder="name@organization.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Security Password
                  </label>
                  <span className="text-[11px] text-teal-400 hover:text-teal-300 cursor-pointer">
                    Demo Mode Active
                  </span>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-10 py-2.5 text-xs bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors font-mono"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-800 text-teal-500 focus:ring-0 focus:ring-offset-0"
                  />
                  <span>Stay logged in</span>
                </label>
                <span className="text-slate-500 text-[11px]">Protected by Presidio</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-slate-950 font-bold text-xs hover:from-teal-400 hover:to-emerald-300 active:scale-95 transition-all shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? (
                  <span>Authenticating Session...</span>
                ) : (
                  <>
                    <span>Launch {activeAccount.title} Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Instant Logins */}
            <div className="mt-5 pt-4 border-t border-slate-800/80 text-center">
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mb-2">
                1-Click Quick Demo Sign-In
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onLogin('management', 'rajesh.rao@pharmalead.ai')}
                  className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-semibold text-teal-400 hover:text-teal-300 transition-colors"
                >
                  Management
                </button>
                <button
                  type="button"
                  onClick={() => onLogin('rep', 'aarav.sharma@pharmalead.ai')}
                  className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Medical Rep
                </button>
                <button
                  type="button"
                  onClick={() => onLogin('customer', 'ks.ramesh@manipalcancer.org')}
                  className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Customer
                </button>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl w-full mx-auto px-6 py-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>© 2026 PharmaLead AI Platform • IEEE Life Sciences & Healthcare Innovation</p>
        <div className="flex items-center gap-4">
          <span>Enterprise Security</span>
          <span>•</span>
          <span>FastAPI + SciPy Engine</span>
          <span>•</span>
          <span>22 Indian Languages</span>
        </div>
      </footer>

    </div>
  );
};
