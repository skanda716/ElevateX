import React, { useEffect, useState } from 'react';
import {
  Settings,
  Sun,
  Moon,
  Globe,
  User,
  Briefcase,
  Building2,
  Users,
  Mail,
  Phone,
  MapPin,
  Award,
  CheckCircle2,
  ArrowLeft,
  RotateCcw,
  Save,
  Search,
  LogOut,
  Sliders,
  ShieldCheck,
  Cpu,
  Bell,
  FileText
} from 'lucide-react';
import { AppLanguage, AppTheme, SalesRep, UserProfile, UserRole } from '../types';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from '../i18n/translations';

interface SettingsViewProps {
  theme: AppTheme;
  onChangeTheme: (theme: AppTheme) => void;
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  currentRole: UserRole;
  profiles: Record<UserRole, UserProfile>;
  onUpdateProfile: (role: UserRole, updated: UserProfile) => void;
  onResetProfile: (role: UserRole) => void;
  currentRep: SalesRep;
  onBack: () => void;
  onLogout: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  onChangeTheme,
  language,
  onChangeLanguage,
  currentRole,
  profiles,
  onUpdateProfile,
  onResetProfile,
  currentRep,
  onBack,
  onLogout
}) => {
  const t = TRANSLATIONS[language];
  const [langQuery, setLangQuery] = useState('');
  const [selectedProfileRole, setSelectedProfileRole] = useState<UserRole>(
    currentRole === 'management' ? 'rep' : currentRole
  );
  const [draft, setDraft] = useState<UserProfile>(profiles[selectedProfileRole]);

  const filteredLanguages = LANGUAGE_OPTIONS.filter(opt => {
    const q = langQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      opt.label.toLowerCase().includes(q) ||
      opt.nativeName.toLowerCase().includes(q) ||
      opt.region.toLowerCase().includes(q) ||
      opt.id.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    setDraft(profiles[selectedProfileRole]);
  }, [selectedProfileRole, profiles]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(selectedProfileRole, draft);
  };

  const roleTabs: { id: UserRole; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'rep', label: t.roles.rep, icon: Briefcase },
    { id: 'customer', label: t.roles.customer, icon: Building2 },
    { id: 'management', label: t.roles.management, icon: Users }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900/90 via-teal-950/20 to-slate-900/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold mb-2">
            <Settings className="w-3.5 h-3.5" />
            {t.settings}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {t.settingsTitle}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {t.settingsSubtitle}
          </p>
        </div>

        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-semibold transition-all shrink-0 self-start sm:self-center"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t.backToDashboard}</span>
        </button>
      </div>

      {/* Top Grid: Theme + Language */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance & Theme */}
        <section className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
              {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">{t.appearanceTitle}</h2>
              <p className="text-xs text-slate-400">{t.appearanceSubtitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onChangeTheme('dark')}
              className={`p-4 rounded-xl border text-left transition-all ${
                theme === 'dark'
                  ? 'border-teal-500 bg-teal-500/10 shadow-md shadow-teal-500/10'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-teal-400" />
                  <span className="text-xs font-bold text-white">{t.darkMode}</span>
                </div>
                {theme === 'dark' && <CheckCircle2 className="w-4 h-4 text-teal-400" />}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{t.darkModeDesc}</p>
              <div className="mt-3 h-7 rounded-lg bg-[#020617] border border-slate-700 flex items-center gap-1.5 px-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400"></span>
                <span className="w-10 h-1.5 rounded bg-slate-700"></span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onChangeTheme('light')}
              className={`p-4 rounded-xl border text-left transition-all ${
                theme === 'light'
                  ? 'border-teal-500 bg-teal-500/10 shadow-md shadow-teal-500/10'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-white">{t.lightMode}</span>
                </div>
                {theme === 'light' && <CheckCircle2 className="w-4 h-4 text-teal-400" />}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{t.lightModeDesc}</p>
              <div className="mt-3 h-7 rounded-lg bg-slate-100 border border-slate-300 flex items-center gap-1.5 px-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-600"></span>
                <span className="w-10 h-1.5 rounded bg-slate-300"></span>
              </div>
            </button>
          </div>
        </section>

        {/* Language Selector (22 Scheduled Indian Languages + English) */}
        <section className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">{t.languageTitle}</h2>
                <p className="text-xs text-slate-400">{t.languageSubtitle}</p>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
              {LANGUAGE_OPTIONS.length} Languages
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={langQuery}
              onChange={(e) => setLangQuery(e.target.value)}
              placeholder="Search 22 Indian languages + English (e.g. Hindi, Kannada, Tamil, Marathi)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
            {filteredLanguages.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeLanguage(opt.id)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'border-teal-500 bg-teal-500/10 shadow-md shadow-teal-500/10'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{opt.nativeName}</p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {opt.label} • {opt.region}
                    </p>
                  </div>
                  {active && <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Profile Info Section: Rep, Customer & Management */}
      <section className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">{t.profileTitle}</h2>
              <p className="text-xs text-slate-400">{t.profileSubtitle}</p>
            </div>
          </div>

          {/* Profile Role Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            {roleTabs.map((rt) => {
              const Icon = rt.icon;
              const active = selectedProfileRole === rt.id;
              return (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => setSelectedProfileRole(rt.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? 'bg-teal-500 text-slate-950 font-bold shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{rt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Profile Summary Strip */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {selectedProfileRole === 'rep' ? (
              <img
                src={currentRep.avatar}
                alt={draft.name}
                className="w-12 h-12 rounded-xl object-cover border-2 border-teal-500/40"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-400 flex items-center justify-center font-bold text-sm">
                {selectedProfileRole === 'customer' ? 'HCP' : 'VP'}
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold text-white">{draft.name}</h3>
                {draft.accountCode && (
                  <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                    {draft.accountCode}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                {draft.title} • <span className="text-teal-400">{draft.organizationOrTerritory}</span>
              </p>
            </div>
          </div>

          {selectedProfileRole === 'rep' && (
            <div className="flex items-center gap-3 text-xs">
              <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block">Win Rate</span>
                <span className="font-bold text-emerald-400">{currentRep.winRate}%</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block">Workload</span>
                <span className="font-bold text-white">{currentRep.currentWorkload}/{currentRep.maxCapacity}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block">Q3 Quota</span>
                <span className="font-bold text-cyan-400">{currentRep.quarterlyQuotaAchieved}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Editable Profile Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Full Name</label>
            <div className="relative">
              <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Role / Designation</label>
            <div className="relative">
              <Award className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Phone Number</label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">
              {selectedProfileRole === 'rep'
                ? 'Assigned Territory'
                : selectedProfileRole === 'customer'
                  ? 'Hospital / Institution'
                  : 'Organization Unit'}
            </label>
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={draft.organizationOrTerritory}
                onChange={(e) => setDraft({ ...draft, organizationOrTerritory: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">
              {selectedProfileRole === 'rep'
                ? 'Therapeutic Specialties'
                : selectedProfileRole === 'customer'
                  ? 'Department & Accreditations'
                  : 'Governance Scope'}
            </label>
            <input
              type="text"
              value={draft.specialtiesOrDepartment}
              onChange={(e) => setDraft({ ...draft, specialtiesOrDepartment: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => onResetProfile(selectedProfileRole)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.resetProfile}</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold shadow-md shadow-teal-500/20 transition-all"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{t.saveProfile}</span>
            </button>
          </div>
        </form>

        {/* Quick Side-by-Side Comparison of Rep & Customer Profile Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-800 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-cyan-400 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" /> Medical Rep Profile
              </span>
              <span className="text-[10px] text-slate-400">{profiles.rep.organizationOrTerritory}</span>
            </div>
            <p className="font-semibold text-white">{profiles.rep.name} — {profiles.rep.title}</p>
            <p className="text-[11px] text-slate-400">{profiles.rep.email} • {profiles.rep.phone}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" /> Customer (HCP/Hospital) Profile
              </span>
              <span className="text-[10px] text-slate-400">{profiles.customer.accountCode}</span>
            </div>
            <p className="font-semibold text-white">{profiles.customer.name} — {profiles.customer.title}</p>
            <p className="text-[11px] text-slate-400">{profiles.customer.organizationOrTerritory} • {profiles.customer.phone}</p>
          </div>
        </div>
      </section>

      {/* Role-Specific Operational Preferences */}
      <section className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Sliders className="w-4 h-4 text-teal-400" />
          <h2 className="text-base font-bold text-white">
            {currentRole === 'management'
              ? 'Executive Governance & Scoring Preferences'
              : currentRole === 'rep'
                ? 'Field Representative Route & Communication Preferences'
                : 'Hospital Formulary & Communication Consent Preferences'}
          </h2>
        </div>

        {currentRole === 'management' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-teal-400 block">SciPy Hungarian Optimization</span>
              <p className="text-slate-400">Territory distance weight: 1.0 • Workload balancing penalty: 1.5 • Therapeutic focus bonus: 0.4</p>
              <span className="text-[10px] text-emerald-400 font-medium">Bipartite Matching Active</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-cyan-400 block">Lead Qualification Thresholds</span>
              <p className="text-slate-400">Hot Tier: ≥ 70% probability • Warm Tier: 40–69% • Cold: &lt; 40%</p>
              <span className="text-[10px] text-teal-400 font-medium">Auto-Ingestion Enabled</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-emerald-400 block">Compliance Audit Archival</span>
              <p className="text-slate-400">DPDPA 2023 &amp; HIPAA audit logs retained for 7 years in immutable SQLite ledger.</p>
              <span className="text-[10px] text-emerald-400 font-medium">Audit Trail Operational</span>
            </div>
          </div>
        )}

        {currentRole === 'rep' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-emerald-400 block">Daily Beat Routing</span>
              <p className="text-slate-400">Route sequencing automatically orders emergency trauma &amp; ICU calls first.</p>
              <span className="text-[10px] text-teal-400 font-medium">Intra-City Haversine Routing</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-teal-400 block">Pre-Call Detailing Tone</span>
              <p className="text-slate-400">AI field assistant drafts peer-reviewed trial reprints and pharmacoeconomic data.</p>
              <span className="text-[10px] text-cyan-400 font-medium">Clinical Standard</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-cyan-400 block">Follow-Up Channels</span>
              <p className="text-slate-400">Automated compliant summary dispatch via WhatsApp Business &amp; institutional email.</p>
              <span className="text-[10px] text-emerald-400 font-medium">Verified Channels</span>
            </div>
          </div>
        )}

        {currentRole === 'customer' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-cyan-400 block">Formulary Updates</span>
              <p className="text-slate-400">Receive priority alerts for newly approved oncological &amp; biologics batches.</p>
              <span className="text-[10px] text-emerald-400 font-medium">Opted-In</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-teal-400 block">CME &amp; Scientific Conferences</span>
              <p className="text-slate-400">Invitations to continuing medical education webinars &amp; advisory boards.</p>
              <span className="text-[10px] text-teal-400 font-medium">Quarterly Digest</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="font-bold text-emerald-400 block">DPDPA Consent Control</span>
              <p className="text-slate-400">Strictly no promotional cold calling. All engagements routed through medical affairs.</p>
              <span className="text-[10px] text-emerald-400 font-medium">Governed &amp; Encrypted</span>
            </div>
          </div>
        )}
      </section>

      {/* Session Security & Sign Out Section */}
      <section className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h2 className="text-base font-bold text-white">Session Security &amp; Workspace Sign Out</h2>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
            Active Session
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <p className="text-slate-300 font-semibold">
              Currently signed in as <span className="text-teal-400 font-bold">{profiles[currentRole].name}</span> ({currentRole.toUpperCase()})
            </p>
            <p className="text-slate-500 text-[11px] mt-0.5">
              Signing out will lock access to patient-sensitive institutional pipelines and return to the secure sign-in portal.
            </p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 text-rose-300 hover:text-white border border-rose-500/30 hover:border-rose-500 font-bold transition-all shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of Workspace</span>
          </button>
        </div>
      </section>
    </div>
  );
};
