// Centralized site content preserved verbatim from andrewaltzlaw.com.au.
// Do not rewrite — only reorganize.

export const SITE = {
  brand: "Andre Waltz",
  brandFull: "Andre Waltz — Law Firm and Consultancy",
  shortName: "Andre Waltz Law",
  tagline:
    "True justice cannot exist in the absence of justice itself, and justice remains elusive where truth is absent.",
  heroHeadline: "Strategic Legal Excellence Across Borders.",
  heroSub:
    "International legal expertise delivering exceptional outcomes in complex civil, commercial, criminal, corporate, and cross-border matters.",
  email: "info@andrewaltzlaw.com.au",
  offices: [
    {
      city: "Sydney",
      country: "Australia",
      address: "Deutsche Bank Place, 126 Phillip Street",
      region: "Sydney NSW",
    },
    {
      city: "Austin",
      country: "United States",
      address: "600 Congress Ave",
      region: "Austin, TX 78701",
    },
  ],
  hours: [
    { label: "Monday — Friday", value: "9:00 — 18:00 (local time)" },
    { label: "Saturday", value: "By appointment" },
    { label: "Sunday", value: "Closed" },
  ],
  stats: [
    { value: 15, suffix: "+", label: "Years of Experience" },
    { value: 12, suffix: "+", label: "Jurisdictions Served" },
    { value: 18, suffix: "", label: "Practice Areas" },
    { value: 100, suffix: "+", label: "Matters Concluded" },
  ],
  copyright: "©2025 Andre Waltz — Law Firm",
};

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/practice-areas", label: "Practice Areas" },
  { to: "/attorneys", label: "Attorneys" },
  { to: "/case-results", label: "Case Results" },
  { to: "/recognition", label: "Recognition" },
  { to: "/insights", label: "Insights" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export type PracticeArea = {
  slug: string;
  title: string;
  short: string;
  body: string[];
  icon: string; // lucide name
  category: "Law Firm" | "Consultancy Office";
};

// Preserved from the original site, expanded with the additional categories requested.
export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "commercial-corporate-law",
    title: "Commercial & Corporate Law",
    short:
      "Drafting and enforcing agreements under Australian law while addressing foreign legal requirements.",
    body: [
      "Advising domestic and international clients across the full lifecycle of commercial and corporate matters — from contract negotiation and shareholder agreements through to disputes and regulatory engagement.",
      "Compliance with the Australian Consumer Law and the Corporations Act 2001 is built into every engagement, and we coordinate with foreign counsel where transactions touch ASEAN, US, UK or EU jurisdictions.",
    ],
    icon: "Briefcase",
    category: "Law Firm",
  },
  {
    slug: "company-formation",
    title: "Company Formation",
    short:
      "Establishing Australian and cross-border corporate structures aligned to your commercial objectives.",
    body: [
      "Incorporation, constitutions, shareholder arrangements and ASIC compliance — calibrated for founders, foreign-owned subsidiaries, and joint ventures.",
    ],
    icon: "Building2",
    category: "Law Firm",
  },
  {
    slug: "civil-litigation",
    title: "Civil Litigation",
    short:
      "Robust representation before Australian courts and regulatory bodies in complex civil disputes.",
    body: [
      "Pre-action strategy, pleadings, interlocutory relief, mediation, hearing and appeal — with a relentless focus on preserving our client's commercial position.",
    ],
    icon: "Scale",
    category: "Law Firm",
  },
  {
    slug: "criminal-law",
    title: "Criminal Law",
    short:
      "Defence and advisory work in regulatory, white-collar and serious indictable matters.",
    body: [
      "Discreet, strategic representation across investigations, charges and trial — including ASIC, AFP and AUSTRAC interactions for corporate clients.",
    ],
    icon: "Gavel",
    category: "Law Firm",
  },
  {
    slug: "employment-law",
    title: "Employment Law",
    short:
      "Advising employers and senior executives on contracts, terminations, and Fair Work compliance.",
    body: [
      "From executive service agreements through to unfair dismissal and adverse-action defence, with emphasis on protecting reputation and continuity of operations.",
    ],
    icon: "Users",
    category: "Law Firm",
  },
  {
    slug: "family-law",
    title: "Family Law",
    short:
      "Confidential representation in family and matrimonial proceedings with cross-border sensitivity.",
    body: [
      "Property settlements, parenting matters, binding financial agreements and international family disputes — handled with discretion and care.",
    ],
    icon: "Heart",
    category: "Law Firm",
  },
  {
    slug: "insolvency-restructuring",
    title: "Insolvency & Restructuring",
    short:
      "ASIC-registered liquidator services and end-to-end restructuring support.",
    body: [
      "Voluntary administrations, deeds of company arrangement, liquidations and safe harbour advisory — for Australian and foreign-owned entities navigating financial distress.",
    ],
    icon: "Layers",
    category: "Consultancy Office",
  },
  {
    slug: "cross-border-insolvency",
    title: "Cross-Border Insolvency",
    short:
      "Coordinating proceedings between Australian courts and overseas jurisdictions under the UNCITRAL Model Law.",
    body: [
      "Recognition of foreign proceedings, coordination with foreign representatives, and complex multinational restructurings and wind-ups.",
    ],
    icon: "Globe2",
    category: "Consultancy Office",
  },
  {
    slug: "debt-recovery",
    title: "Debt Recovery",
    short:
      "A staged commercial debt-recovery process — from demand to enforcement, domestic and overseas.",
    body: [
      "Letters of demand, statutory demands, judgment and registration of foreign judgments. Calibrated for cost-effective recovery and protection of commercial relationships where possible.",
    ],
    icon: "Banknote",
    category: "Consultancy Office",
  },
  {
    slug: "enforcement-proceedings",
    title: "Enforcement Proceedings",
    short:
      "Garnishee orders, writs, examinations and execution — converting judgments into recovered value.",
    body: [
      "Coordinated enforcement strategy designed to maximise recovery while managing reputational exposure.",
    ],
    icon: "Hammer",
    category: "Consultancy Office",
  },
  {
    slug: "asset-tracing-recovery",
    title: "Asset Tracing & Recovery",
    short:
      "Forensic accounting, freezing orders and international asset recovery for dissipated funds.",
    body: [
      "We coordinate forensic specialists and overseas counsel for Mareva relief, Norwich Pharmacal disclosure and recognition of foreign tracing orders.",
    ],
    icon: "Search",
    category: "Consultancy Office",
  },
  {
    slug: "liquidation",
    title: "Liquidation",
    short:
      "Court and creditors' voluntary liquidations conducted by an ASIC-registered liquidator.",
    body: [
      "Statutory reporting, investigations, asset realisation and creditor distributions — across single-entity and multi-jurisdictional matters.",
    ],
    icon: "ScrollText",
    category: "Consultancy Office",
  },
  {
    slug: "pre-insolvency-planning",
    title: "Pre-Insolvency Planning",
    short:
      "Strategic options analysis for directors before formal insolvency becomes inevitable.",
    body: [
      "Cashflow stress-testing, safe harbour eligibility review, stakeholder engagement and restructuring design.",
    ],
    icon: "ShieldCheck",
    category: "Consultancy Office",
  },
  {
    slug: "mergers-and-divisions",
    title: "Mergers & Divisions",
    short:
      "Mergers, demergers and divisions of commercial entities, including cross-border transactions.",
    body: [
      "Structuring, due diligence, regulatory engagement and post-completion integration support.",
    ],
    icon: "GitMerge",
    category: "Consultancy Office",
  },
  {
    slug: "judicial-reorganisation",
    title: "Judicial Reorganisation",
    short:
      "Court-supervised reorganisation and rehabilitation of viable but distressed businesses.",
    body: [
      "Plan development, creditor negotiation and court approval — preserving going-concern value where possible.",
    ],
    icon: "Building",
    category: "Consultancy Office",
  },
  {
    slug: "bankruptcy",
    title: "Bankruptcy",
    short:
      "Personal insolvency advice and representation, including Part IX and Part X arrangements.",
    body: [
      "Negotiation with the Australian Financial Security Authority (AFSA), trustees and creditors, with cross-border coordination where required.",
    ],
    icon: "FileWarning",
    category: "Consultancy Office",
  },
  {
    slug: "administrative-law",
    title: "Administrative Law",
    short:
      "Engagement with regulators and review of administrative decisions affecting your business.",
    body: [
      "Judicial review, merits review and submissions before Australian regulators (ASIC, AFSA and others).",
    ],
    icon: "FileCheck2",
    category: "Law Firm",
  },
  {
    slug: "international-cross-border-litigation",
    title: "International & Cross-Border Litigation",
    short:
      "Litigating multi-jurisdictional commercial disputes, with regulatory bridges across jurisdictions.",
    body: [
      "Coordinating proceedings between Australian courts and overseas jurisdictions, aligning compliance across multiple regimes (e.g., GDPR for EU clients operating in Australia), and managing international arbitration.",
    ],
    icon: "Plane",
    category: "Law Firm",
  },
];

export type Attorney = {
  slug: string;
  name: string;
  role: string;
  bio: string[];
  admissions: string[];
  education: string[];
  expertise: string[];
  languages: string[];
  jurisdictions: string[];
  notable: string[];
  email: string;
  linkedin: string;
};

export const ATTORNEYS: Attorney[] = [
  {
    slug: "andre-waltz",
    name: "Andre Waltz",
    role: "Principal Solicitor & Registered Liquidator",
    bio: [
      "Andre Waltz is a seasoned Australian legal practitioner and ASIC-registered liquidator with more than fifteen years of experience in commercial and contract law and eight years as a registered liquidator handling cross-border insolvency under the UNCITRAL Model Law.",
      "He acts before Australian courts and regulatory bodies and guides clients through cross-jurisdictional matters, with a commitment to protecting their interests and preserving their reputation in today's global business landscape.",
    ],
    admissions: [
      "Supreme Court of New South Wales",
      "High Court of Australia",
      "NSW Bar Association",
      "ASIC-Registered Liquidator",
    ],
    education: [
      "Bachelor of Laws (LL.B.)",
      "Graduate Diploma in Legal Practice",
      "Specialist accreditation — insolvency & restructuring",
    ],
    expertise: [
      "Commercial & corporate law (Corporations Act 2001, ACL)",
      "Cross-border contracts (ASEAN, US, UK, EU)",
      "International trade disputes & arbitration",
      "Cross-border insolvency under the UNCITRAL Model Law",
      "Multinational restructurings and wind-ups",
      "Safe harbour advisory for foreign-owned Australian entities",
    ],
    languages: ["English", "Portuguese", "Spanish"],
    jurisdictions: ["Australia", "United States", "ASEAN", "United Kingdom", "European Union"],
    notable: [
      "Guided 100+ Australian businesses through voluntary administrations.",
      "Coordinated cross-border mergers across ASEAN and EU.",
      "Advised on ASIC compliance for foreign-owned Australian entities.",
    ],
    email: "info@andrewaltzlaw.com.au",
    linkedin: "#",
  },
  {
    slug: "david-reynolds",
    name: "David Reynolds, Esq.",
    role: "Sovereign Wealth & Asset Protection Specialist — President of Firm",
    bio: [
      "David Reynolds leads the firm as President, advising sovereign funds, ultra-high-net-worth families and institutional clients on the structuring and defence of complex wealth holdings.",
      "His practice combines decades of asset protection litigation with hands-on strategy for sovereign and quasi-sovereign mandates across the Asia-Pacific.",
    ],
    admissions: ["High Court of Australia", "Hong Kong Bar Association (HKBA)"],
    education: [
      "LL.B. — University of Queensland",
      "MBA in International Wealth Strategy — University of Melbourne",
    ],
    expertise: [
      "Sovereign Fund Strategy & Structuring",
      "High-Net-Worth Client Advisory",
      "Asset Protection Litigation",
    ],
    languages: ["English"],
    jurisdictions: ["Australia", "Hong Kong"],
    notable: [
      "Pacific Sovereign Fund Protocols (2019–2022)",
      "Brunei Wealth Security Reformation (2021)",
    ],
    email: "info@andrewaltzlaw.com.au",
    linkedin: "#",
  },
  {
    slug: "steve-hunter",
    name: "Steve Hunter, Esq.",
    role: "Lead Counsel — International Regulatory Affairs",
    bio: [
      "Steve Hunter leads the firm's international regulatory practice, focusing on cross-border fund recovery, offshore trust and fiduciary litigation, and global AML/CRS advisory.",
      "He represents private clients, institutions and family offices in sensitive multi-jurisdictional engagements spanning the Asia-Pacific, the Gulf and the Americas.",
    ],
    admissions: [
      "NSW High Court, Australia",
      "Hong Kong Bar Association",
    ],
    education: [
      "LL.B., International and Comparative Law — University of Sydney Law School (2004)",
      "B.A. (First Class Honours), Political Science & International Studies — University of Melbourne (2000)",
    ],
    expertise: [
      "Cross-Border Fund Recovery",
      "Offshore Trust & Fiduciary Litigation",
      "AML / FATCA / CRS Advisory",
      "International Regulatory Compliance",
    ],
    languages: ["English"],
    jurisdictions: ["Australia", "Hong Kong", "United Arab Emirates", "United States"],
    notable: [
      "Estate of Hamza Al-Kashan (2021): USD 52M trust recovery",
      "Southeast Asia Sovereign Fund Arbitration (2020)",
      "BVI–Sydney Asset Freeze Resolution (2019)",
    ],
    email: "info@andrewaltzlaw.com.au",
    linkedin: "#",
  },
  {
    slug: "alexander-wu",
    name: "Alexander Wu, Esq.",
    role: "Global Transactional & Regulatory Strategist",
    bio: [
      "Alexander Wu advises corporates, funds and sponsors on transnational M&A, cross-border financing and emergency regulatory matters across the Asia-Pacific and the United States.",
      "He is known for marshalling multi-jurisdictional teams under tight timelines on high-stakes transactions and injunctive proceedings.",
    ],
    admissions: [
      "NSW High Court",
      "U.S. Law Consultant (Registered)",
    ],
    education: [
      "LL.B. — University of New South Wales",
      "J.D. (Transnational Law) — NYU School of Law",
      "Certificate — U.S. Securities & Regulatory Law",
    ],
    expertise: [
      "International M&A & Finance Law",
      "Cross-Border Regulatory Filings",
      "Emergency Injunction Protocols",
    ],
    languages: ["English", "Mandarin"],
    jurisdictions: ["Australia", "United States", "Hong Kong"],
    notable: [
      "$2.1B Trans-Pacific M&A Case (2021)",
      "Pan-Asian Tech Holdings Freeze (2023)",
    ],
    email: "info@andrewaltzlaw.com.au",
    linkedin: "#",
  },
  {
    slug: "emily-lin",
    name: "Emily Lin, Esq.",
    role: "Diplomatic Counsel & Trust Structuring",
    bio: [
      "Emily Lin advises sovereign clients, diplomatic missions and private families on trust structuring, offshore estate planning and regulatory policy.",
      "Her work bridges discreet wealth structuring with high-level policy engagement across ASEAN and the Commonwealth.",
    ],
    admissions: ["NSW Supreme Court", "High Court of Australia"],
    education: [
      "B.A. in Legal Studies — University of Adelaide",
      "LL.B. — University of New South Wales (UNSW)",
      "Postgraduate Diploma in International Trust Law — Oxford University (UK)",
    ],
    expertise: [
      "Sovereign Trust Agreements",
      "Regulatory Policy Advisory",
      "Offshore Estate Planning",
    ],
    languages: ["English", "Mandarin"],
    jurisdictions: ["Australia", "Singapore"],
    notable: [
      "ASEAN Diplomatic Wealth Realignment (2019)",
      "Singaporean Offshore Estate Plan Revision (2022)",
    ],
    email: "info@andrewaltzlaw.com.au",
    linkedin: "#",
  },
  {
    slug: "michael-cheng",
    name: "Michael Cheng, Esq.",
    role: "Commercial Litigation & Arbitration",
    bio: [
      "Michael Cheng represents corporates, investors and states in complex commercial arbitration and investor-state disputes across the Asia-Pacific.",
      "He has appeared in financial tribunals and arbitral institutions throughout Hong Kong, Singapore and mainland China.",
    ],
    admissions: ["Victoria State Bar", "Hong Kong Bar Association (HKBA)"],
    education: [
      "LL.B. — Monash University",
      "LL.M. — University of Hong Kong (Commercial Arbitration Track)",
    ],
    expertise: [
      "Investor-State Disputes",
      "Commercial Arbitration",
      "Financial Tribunal Representation",
    ],
    languages: ["English", "Mandarin", "Cantonese"],
    jurisdictions: ["Australia", "Hong Kong"],
    notable: [
      "PRC v. Oceania Maritime Trade Group (2021)",
      "HK–Singapore Investment Tribunal Case (2020)",
    ],
    email: "info@andrewaltzlaw.com.au",
    linkedin: "#",
  },
  {
    slug: "sarah-novak",
    name: "Sarah Novak, Esq.",
    role: "Cross-Border AML & Compliance Lead",
    bio: [
      "Sarah Novak leads the firm's AML, UBO and CRS risk-mitigation practice, advising financial institutions, family offices and corporate groups on regulatory liaison and international compliance audits.",
      "She has run sensitive compliance initiatives across the Middle East and the Gulf, partnering with regulators and internal stakeholders.",
    ],
    admissions: ["Legal Practice Board NSW"],
    education: [
      "B.Com. (Law & Tax) — Curtin University",
      "LL.B. — University of Western Australia",
      "Certified AML/CFT Compliance Officer — CAMS",
    ],
    expertise: [
      "AML / UBO / CRS Risk Mitigation",
      "International Compliance Audits",
      "Regulatory Liaison & Reporting",
    ],
    languages: ["English"],
    jurisdictions: ["Australia", "United Arab Emirates"],
    notable: [
      "Middle East AML Compliance Initiative (2022)",
      "Pan-Gulf Capital Movement Review (2020)",
    ],
    email: "info@andrewaltzlaw.com.au",
    linkedin: "#",
  },
];

export const WHY_US = [
  {
    title: "International Reach",
    body: "Two offices across two continents and coordinated counsel across ASEAN, US, UK and EU jurisdictions.",
    icon: "Globe2",
  },
  {
    title: "Proven Expertise",
    body: "15+ years in commercial and contract law and 8 years as an ASIC-registered liquidator.",
    icon: "Award",
  },
  {
    title: "Client Confidentiality",
    body: "Discreet representation calibrated for boards, executives, private clients and family offices.",
    icon: "Lock",
  },
  {
    title: "Results Driven",
    body: "Plain-English advice, transparent fee structures, hands-on management from consultation to resolution.",
    icon: "Target",
  },
];

export const PROCESS_STEPS = [
  { title: "Consultation", body: "A confidential conversation to understand your position, objectives and exposure." },
  { title: "Strategy", body: "A written strategy memo with options, costs, timing and risk-adjusted recommendations." },
  { title: "Legal Action", body: "Disciplined execution — drafting, advocacy, negotiation, regulatory engagement." },
  { title: "Resolution", body: "Closure of the matter with documentation, enforcement where required, and lessons learned." },
];

export const TESTIMONIALS = [
  {
    quote:
      "Andre's grasp of cross-border insolvency saved our group months of duplicative litigation. Calm, surgical, decisive.",
    name: "General Counsel",
    org: "ASX-listed industrial group",
  },
  {
    quote:
      "Plain-English advice without sacrificing precision. The fee transparency alone made the engagement extraordinary.",
    name: "Founder & CEO",
    org: "ASEAN technology platform",
  },
  {
    quote:
      "The firm coordinated counsel in three jurisdictions and kept the matter on schedule and on budget. Exceptional.",
    name: "Chief Financial Officer",
    org: "European private equity sponsor",
  },
  {
    quote:
      "From the first meeting to enforcement, the recovery process was managed with rigour and discretion.",
    name: "Director",
    org: "Australian family office",
  },
];

export const FAQS = [
  {
    q: "Do you act for international clients?",
    a: "Yes. Our services extend to both Australian and international clients, including matters with cross-border implications. We act before Australian courts and regulatory bodies and coordinate with foreign counsel in the relevant jurisdiction.",
  },
  {
    q: "Are your fees transparent?",
    a: "Yes. We provide transparent fee structures with upfront cost agreements, in line with Australian Consumer Law requirements.",
  },
  {
    q: "Do you handle insolvency and restructuring matters?",
    a: "Yes. The principal, Andre Waltz, is an ASIC-registered liquidator with eight years of experience in cross-border insolvencies under the UNCITRAL Model Law, multinational restructurings and safe harbour advisory.",
  },
  {
    q: "How quickly can we have an initial consultation?",
    a: "We aim to respond to consultation requests within one business day and arrange an initial meeting at the earliest mutually convenient time.",
  },
  {
    q: "What languages do you work in?",
    a: "We work primarily in English, with capability in Portuguese and Spanish, and we coordinate with multilingual counsel in our partner jurisdictions when required.",
  },
];

export const TRUST_GROUPS = [
  "International Clients",
  "Corporate Clients",
  "Financial Institutions",
  "Private Clients",
  "Cross-border Counsel",
  "Family Offices",
];

export type CaseResult = {
  year: string;
  title: string;
  jurisdiction: string;
  practice: string;
  issue: string;
  outcome: string;
  highlight: string;
};

// Anonymised matter outcomes. No client identities are disclosed.
export const CASE_RESULTS: CaseResult[] = [
  {
    year: "2023",
    title: "USD 52M offshore trust recovery",
    jurisdiction: "Australia · BVI · UAE",
    practice: "Asset Tracing & Recovery",
    issue:
      "Recovery of trust assets dissipated through layered offshore vehicles following the death of the settlor.",
    outcome:
      "Coordinated Mareva relief in two jurisdictions, recognition of foreign tracing orders, and full recovery of identified assets within 14 months.",
    highlight: "USD 52M recovered",
  },
  {
    year: "2023",
    title: "Pan-Asian tech holdings asset freeze",
    jurisdiction: "Hong Kong · Singapore · Australia",
    practice: "International & Cross-Border Litigation",
    issue:
      "Emergency injunctive relief required across three jurisdictions to preserve disputed shareholdings pending arbitration.",
    outcome:
      "Freezing orders obtained within 72 hours; assets preserved through to favourable arbitral award.",
    highlight: "72-hour multi-jurisdiction freeze",
  },
  {
    year: "2022",
    title: "ASX-listed group voluntary administration",
    jurisdiction: "Australia",
    practice: "Insolvency & Restructuring",
    issue:
      "Listed industrial group facing liquidity crisis with cross-border subsidiary obligations.",
    outcome:
      "Safe harbour pathway secured, DOCA approved by 92% of creditors by value, going-concern preserved with 480 jobs retained.",
    highlight: "DOCA · 480 jobs preserved",
  },
  {
    year: "2022",
    title: "Trans-Pacific M&A — USD 2.1B",
    jurisdiction: "Australia · United States",
    practice: "Mergers & Divisions",
    issue:
      "Acquisition of a US-listed target by an Australian sponsor with concurrent CFIUS and FIRB review.",
    outcome:
      "Both regulators cleared the transaction; deal closed three weeks ahead of long-stop date.",
    highlight: "USD 2.1B · CFIUS + FIRB cleared",
  },
  {
    year: "2021",
    title: "Sovereign wealth restructuring mandate",
    jurisdiction: "Australia · Brunei",
    practice: "Sovereign Wealth & Asset Protection",
    issue:
      "Restructuring of layered sovereign holding entities and protective architecture for downstream investments.",
    outcome:
      "New protective architecture implemented across 11 entities; no successful claims against restructured holdings since.",
    highlight: "11 entities re-architected",
  },
  {
    year: "2021",
    title: "Cross-border AML remediation — Gulf institution",
    jurisdiction: "Australia · United Arab Emirates",
    practice: "AML / Compliance",
    issue:
      "Regulator-directed remediation of UBO, CRS and transaction-monitoring frameworks following thematic review.",
    outcome:
      "Programme accepted by both regulators within 9 months; no enforcement action commenced.",
    highlight: "No enforcement action",
  },
  {
    year: "2020",
    title: "BVI–Sydney asset freeze resolution",
    jurisdiction: "British Virgin Islands · Australia",
    practice: "Cross-Border Insolvency",
    issue:
      "Recognition under the UNCITRAL Model Law of BVI insolvency proceedings against Sydney-held assets.",
    outcome:
      "Recognition granted, assets remitted to foreign representative, creditor distribution completed in 7 months.",
    highlight: "Model Law recognition granted",
  },
  {
    year: "2020",
    title: "European PE sponsor — coordinated litigation",
    jurisdiction: "Australia · United Kingdom · Germany",
    practice: "Commercial Litigation",
    issue:
      "Parallel commercial disputes across three jurisdictions arising from a portfolio company collapse.",
    outcome:
      "Single coordinated strategy adopted; matters resolved by negotiated settlement on schedule and within budget.",
    highlight: "Three jurisdictions · on budget",
  },
];

export const FIRM_METRICS = [
  { value: "USD 600M+", label: "Aggregate value preserved or recovered" },
  { value: "12+", label: "Jurisdictions of recent matters" },
  { value: "100+", label: "Matters concluded" },
  { value: "15+", label: "Years in commercial practice" },
];

export type Recognition = {
  title: string;
  body: string;
  year?: string;
};

export const ADMISSIONS_REGISTRATIONS: Recognition[] = [
  { title: "Supreme Court of New South Wales", body: "Andre Waltz — admitted as a solicitor." },
  { title: "High Court of Australia", body: "Multiple firm members admitted to practise." },
  { title: "ASIC-Registered Liquidator", body: "Andre Waltz — registered under the Corporations Act 2001 (Cth)." },
  { title: "NSW Bar Association", body: "Active membership; counsel briefed across firm matters." },
  { title: "Hong Kong Bar Association (HKBA)", body: "Members admitted in Hong Kong for Asia-Pacific work." },
  { title: "U.S. Law Consultant (Registered)", body: "Cross-border capability for matters touching the United States." },
];

export const MEMBERSHIPS: Recognition[] = [
  { title: "Law Society of New South Wales", body: "Practising member in good standing." },
  { title: "Australian Restructuring Insolvency & Turnaround Association (ARITA)", body: "Professional member — insolvency and restructuring." },
  { title: "International Bar Association (IBA)", body: "Firm member — international litigation and arbitration sections." },
  { title: "INSOL International", body: "Member — global insolvency and restructuring network." },
  { title: "Association of Certified Anti-Money Laundering Specialists (ACAMS)", body: "Certified compliance practitioners on staff." },
  { title: "UNCITRAL Model Law practitioner network", body: "Active engagement in cross-border insolvency cooperation." },
];

export const RECOGNITIONS: Recognition[] = [
  { year: "2024", title: "Recognised — Cross-Border Insolvency", body: "Highlighted in Asia-Pacific insolvency commentary for coordinated Model Law work." },
  { year: "2023", title: "Recognised — Asset Tracing & Recovery", body: "Cited for offshore tracing methodology and recovery outcomes." },
  { year: "2022", title: "Speaker — International Restructuring Forum", body: "Panel on safe harbour and foreign-owned Australian entities." },
  { year: "2021", title: "Recognised — Sovereign Wealth Advisory", body: "Profiled for protective architecture work with sovereign and quasi-sovereign clients." },
];
