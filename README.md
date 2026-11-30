# PharmaLead AI 🧬💊

> **AI-Powered Lead Qualification, Intelligent Assignment and Opportunity Acceleration for the Life Sciences & Pharmaceutical Industry**  
> *Developed for J N N College of Engineering (JNNCE) Hackathon | IEEE Mangalore Subsection*

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-teal.svg)](https://tailwindcss.com/)
[![Compliance](https://img.shields.io/badge/Compliance-DPDPA%20%7C%20HIPAA%20%7C%20CDSCO-emerald.svg)]()

---

## 📌 Executive Summary

The Life Sciences and Pharmaceutical industry engages with a diverse ecosystem: Healthcare Professionals (HCPs), hospitals, clinics, diagnostic laboratories, pharmacies, distributors, and research institutions. Managing and accelerating these high-value opportunities is typically hindered by:
1. **Manual Lead Qualification Latency**: Delayed identification of high-potential leads by specialty, bed size, and purchase intent.
2. **Sales Rep Mismatch & Collisions**: Inefficient distribution without consideration of territory boundaries, therapeutic expertise, and workload capacity.
3. **Stalled Opportunities & Lack of Actionable Insights**: Opportunities missed due to delayed follow-ups and uncoordinated outreach.
4. **Healthcare Regulatory Compliance**: Stringent requirements around promotional consent, DPDPA, HIPAA, and CDSCO ethical marketing standards.

**PharmaLead AI** solves this through an end-to-end AI-driven platform that unifies omnichannel lead capture, performs explainable qualification (XAI/SHAP), executes optimal territory assignment via the Hungarian algorithm, and generates contextual pre-meeting briefs with a Generative AI Sales Copilot.

---

## 🖥️ Multi-Persona Dashboards

PharmaLead AI features dedicated, role-based workflows for all three healthcare stakeholders:

### 1. Management & Commercial Operations Dashboard
* Designed for VPs of Sales, Commercial Excellence Directors, and Territory Operations Leads.
* **Pipeline Analytics & Revenue Forecasts**: Ingestion velocity (+18% QoQ), conversion probabilities, and territory quota attainment.
* **SciPy Hungarian Algorithm Batch Assignment**: Solves optimal one-to-one matrix matching across rep capacity slots and pending institutional leads.
* **Deduplication Review Queue**: Powered by **RapidFuzz** (token_set_ratio ≥ 92%) and **pgvector** semantic similarity to prevent account collisions.
* **Stalled Opportunities Radar**: Flags accounts inactive for > 14 days and triggers automated reactivation nudges.

### 2. Medical Representative (MR / Field Sales) Dashboard
* Designed for Field Sales Specialists, Key Account Managers, and Scientific Engagement Reps.
* **Daily Hospital Beat & Call Planner**: Route-optimized hospital visit schedules (e.g., Manipal Comprehensive Cancer Center, Apollo Heart Institute) with interactive completion check-offs.
* **Pre-Meeting Clinical Dossier & Objection Counter**: Instant access to Phase III trial endpoints, OS/PFS concordance data, cold-chain metrics, and reimbursement counters.
* **My Territory Pipeline & Urgent NBA Queue**: One-click execution of Next Best Actions (compliant emails and WhatsApp briefs carrying regulatory review tags).

### 3. Customer Portal (HCPs, Hospitals & Diagnostic Labs)
* Designed for Doctors, Hospital Directors, Cath Lab Heads, and Laboratory Procurement Officers.
* **Clinical Inquiries & Quotation Tracker**: Real-time status on sample evaluations, demonstration sessions, and commercial formulary tenders.
* **Scientific Research & Regulatory Clearances Library**: Downloadable CDSCO Form 46 approvals, ISO 15189 certifications, and clinical study protocols.
* **DPDPA 2023 & HIPAA Consent Preferences**: Granular consent controls for CME invitations, trial alerts, and in-person medical representative visits.

---

## 🏗️ Technology Stack & Library Roles

| Layer | Technology | Role & Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons | Responsive multi-persona dashboards, dark/slate clinical glassmorphism UI |
| **Backend API** | Python 3.11, FastAPI, Uvicorn | Async REST APIs, WebSocket live alerts, automatic Swagger/OpenAPI docs |
| **ML & Scoring** | scikit-learn, XGBoost | Dual-model architecture: Lead Fit Scoring & Opportunity Conversion Probability |
| **Explainable AI (XAI)** | SHAP (SHapley Additive exPlanations) | Feature attribution breakdowns (Org Type, Therapeutic Match, Purchase Intent, Inactivity) |
| **Assignment Optimization** | SciPy (`linear_sum_assignment`) | Hungarian algorithm for optimal batch lead-to-rep allocation balancing workloads |
| **NLP & Extraction** | spaCy, Hugging Face Zero-Shot, EasyOCR | Entity recognition from delegate business cards, OCR document scanning |
| **Deduplication** | RapidFuzz, pgvector | Token set ratio matching and semantic cosine distance lookups |
| **Generative AI** | OpenAI / Azure OpenAI (GPT-4o) | Medical affairs email drafting, executive pre-meeting dossiers, Copilot chat |
| **Database** | PostgreSQL 16 + pgvector | Relational storage for accounts, leads, consents, audit trails, and vector embeddings |
| **Compliance & Security** | DPDPA, HIPAA, Fernet encryption, RBAC | Encrypted PII at rest, immutable activity audit stream, promotional consent guardrails |

---

## 🚀 Getting Started

### Prerequisites
* Node.js (v18+) & npm

### Local Installation

```bash
# 1. Clone repository
git clone https://github.com/skanda716/ElevateX.git
cd ElevateX

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
http://localhost:5173/
```

### Production Build

```bash
npm run build
npm run preview
```

---

## 🔒 Healthcare Regulatory Compliance & Guardrails

1. **Promotional Consent Verification**: Promotional and scientific outreach is blocked unless explicit opt-in consent is recorded.
2. **Human-in-the-Loop Review**: All AI-generated outreach drafts carry a mandatory `Needs Regulatory Review` banner before dispatch.
3. **Cryptographic Audit Trail**: Every score calculation, territory reassignment, record merge, and manager override is timestamped in the audit log.

---

## 👥 Authors & Attribution
* **Project**: PharmaLead AI
* **Event**: J N N College of Engineering (JNNCE) Hackathon
* **Repository**: [https://github.com/skanda716/ElevateX](https://github.com/skanda716/ElevateX)
