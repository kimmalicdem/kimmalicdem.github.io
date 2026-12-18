import type {
  NavLink,
  KeyFigure,
  Service,
  SkillCategory,
  ExperienceItem,
  DashboardProject,
  PersonalProjectData,
  PersonalInfo,
  Certification,
} from '../types';

import dashboard1 from '../assets/dashboards/dashboard-1.png';
import dashboard2 from '../assets/dashboards/dashboard-2.png';
import dashboard3 from '../assets/dashboards/dashboard-3.png';
import dashboard4 from '../assets/dashboards/dashboard-4.png';

import compScore from '../assets/project/comp-score.webp';
import nextPick from '../assets/project/next-pick.webp';
import proComps from '../assets/project/pro-comps.webp';
import presets from '../assets/project/presets.webp';
import metaTiers from '../assets/project/meta-tiers.webp';
import metaTable from '../assets/project/meta-table.webp';
import savedComps from '../assets/project/saved.webp';
import shareCard from '../assets/project/share-card.webp';

import profilePhoto from '../assets/profile/profile.jpg';

/**
 * ---------------------------------------------------------------------------
 * PERSONAL / RESUME INFO
 * All facts below come directly from the supplied resume.
 * Home address and phone are intentionally not displayed; only city/country.
 * ---------------------------------------------------------------------------
 */
export const personalInfo: PersonalInfo = {
  name: 'Kim Oliver A. Malicdem',
  title: 'Business Intelligence Analyst',
  specialty: 'Data & Risk Analytics',
  summary:
    '2+ years turning high-volume transaction data into revenue, risk, and operational decisions. I build the Power BI and Looker Studio dashboards leadership reviews, automate recurring reporting in Python, and bring the same analysis to fraud and KYC review.',
  email: 'malicdemkimoliver@gmail.com',
  phone: '0949 988 0035',
  location: 'Bataan, Philippines',
  linkedin: 'https://linkedin.com/in/kim-malicdem-4460681a7',
  github: 'https://github.com/malicdemkimoliver-sketch',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  photo: profilePhoto,
};

/**
 * ---------------------------------------------------------------------------
 * NAVIGATION
 * ---------------------------------------------------------------------------
 */
export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Dashboards', href: '#dashboards' },
  { label: 'Project', href: '#project' },
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
];

/**
 * ---------------------------------------------------------------------------
 * KEY FIGURES (hero)
 * Each figure is a resume result; `source` says which role it came from.
 * ---------------------------------------------------------------------------
 */
export const keyFigures: KeyFigure[] = [
  {
    strength: 'Reporting automation',
    value: '30%',
    label: 'less manual reporting time, about 10 hours a week, after automating recurring reports in Python',
    source: 'Central One PH, 2024',
    chart: { kind: 'change', measure: 'Manual reporting time', before: 100, after: 70 },
  },
  {
    strength: 'Fraud and risk detection',
    value: '40–50%',
    label: 'reduction in fraud-related losses through behavioral and transaction-pattern review',
    source: 'Aurora Holdings, 2025–',
    chart: { kind: 'change', measure: 'Fraud losses, as a range', before: 100, after: 50, afterMax: 60 },
  },
  {
    strength: 'Risk scoring',
    value: '+20%',
    label: 'fraud detection accuracy after refining the risk-scoring criteria',
    source: 'Aurora Holdings, 2025–',
    chart: { kind: 'change', measure: 'Detection accuracy', before: 100, after: 120 },
  },
  {
    strength: 'SQL and Python analysis',
    value: '10K+',
    label: 'rows of transaction data analyzed daily in SQL and Python',
    source: 'Central One PH, 2024',
    chart: { kind: 'count', measure: '1 square = 100 rows a day' },
  },
];

/**
 * ---------------------------------------------------------------------------
 * ABOUT
 * ---------------------------------------------------------------------------
 */
export const aboutParagraphs: string[] = [
  'I am a Business Intelligence Analyst who works at the intersection of data, risk, and operations. Over the past two years I have analyzed 10K+ row transactional datasets to surface the revenue, retention, and conversion trends that shape pricing and operational decisions.',
  'My approach starts with the business question, not the tool: I clean and model the data in SQL and Python, then translate it into executive dashboards in Power BI and Looker Studio that leadership can act on without needing to interpret raw numbers themselves.',
  'Alongside dashboarding, I automate the recurring reporting work that eats analyst time, and I apply the same analytical rigor to fraud and risk review, flagging suspicious transaction patterns before they become losses.',
];

/**
 * ---------------------------------------------------------------------------
 * CAPABILITIES (stakeholder-facing, generated from resume-supported skills)
 * ---------------------------------------------------------------------------
 */
export const services: Service[] = [
  {
    title: 'Business intelligence dashboards',
    description:
      'Turn disconnected operational data into clear KPI dashboards that help leadership monitor performance and make faster decisions.',
    outcome: 'Visibility into revenue, conversion, and retention KPIs',
    tools: ['Power BI', 'Looker Studio', 'Tableau'],
  },
  {
    title: 'Reporting automation',
    description:
      'Replace manual, spreadsheet-driven reporting with automated Python workflows that run on schedule and eliminate entry errors.',
    outcome: 'Less manual reporting work and more analyst time',
    tools: ['Python', 'Pandas', 'Automation scripting'],
  },
  {
    title: 'SQL analysis and modeling',
    description:
      'Query and model large transactional datasets using window functions, CASE logic, and multi-table joins to answer business questions accurately.',
    outcome: 'A single source of truth for revenue and operational data',
    tools: ['SQL', 'PostgreSQL', 'MySQL', 'Trino/Pinot'],
  },
  {
    title: 'Fraud and risk detection',
    description:
      'Analyze behavioral and transaction patterns to flag high-risk accounts earlier and strengthen fraud-review workflows.',
    outcome: 'Fewer fraud-related losses and repeat escalations',
    tools: ['Risk scoring', 'KYC review', 'Behavioral analysis'],
  },
  {
    title: 'KPI and funnel analytics',
    description:
      'Track the full funnel from sign-up to first deposit to retention, so stakeholders can see exactly where performance shifts.',
    outcome: 'Unusual performance changes caught earlier',
    tools: ['KPI tracking', 'Funnel analytics', 'Revenue and conversion analysis'],
  },
  {
    title: 'Data cleaning and transformation',
    description:
      'Clean and structure messy transactional data so it is reliable enough to drive pricing and operational decisions.',
    outcome: 'Better data quality and trust in reported numbers',
    tools: ['Python', 'SQL', 'Excel (Advanced)'],
  },
  {
    title: 'Executive reporting',
    description:
      'Package analysis into concise, decision-ready reports and dashboards built specifically for leadership audiences.',
    outcome: 'Faster, better-informed business decisions',
    tools: ['Power BI', 'Looker Studio', 'Google Sheets'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * DASHBOARD PORTFOLIO
 * Titles, periods, and context are taken from the visible content of each
 * screenshot. width/height are the image's pixel size (prevents layout shift).
 * ---------------------------------------------------------------------------
 */
export const dashboardProjects: DashboardProject[] = [
  {
    id: 'market-performance',
    image: dashboard1,
    width: 1280,
    height: 709,
    title: 'Market & Financial Performance',
    period: 'Aug 2024',
    context:
      'Executive view of deposit and withdrawal activity, cash flow, and sign-up-to-deposit conversion over a monthly reporting window.',
    focus: [
      'Wallet activity: deposits, withdrawals, redeposit rate',
      'Bet performance: turnover, margin, net profit',
      'New sign-ups, first-time deposits, and conversion rate',
    ],
    tools: ['Looker Studio'],
  },
  {
    id: 'web-traffic-engagement',
    image: dashboard2,
    width: 891,
    height: 869,
    title: 'Web Traffic & Engagement',
    period: 'Jan–Dec 2024',
    context:
      'Annual site analytics view built to help stakeholders understand where traffic comes from and how engaged those visitors are.',
    focus: [
      'Sessions, engagement rate, and engagement per view',
      'Traffic by channel group and bounce rate',
      'Audience by region, country, age, and gender',
    ],
    tools: ['Looker Studio', 'Google Analytics 4'],
  },
  {
    id: 'competitive-brand-analysis',
    image: dashboard3,
    width: 1174,
    height: 661,
    title: 'Competitive Brand Analysis',
    period: 'Aug–Dec 2024',
    context:
      'Comparative dashboard tracking turnover by game type and vendor across competing brands, filterable by brand, vendor, game type, and month.',
    focus: [
      'Turnover trends by game type over time',
      'Month-over-month change by game type and vendor',
      'Cross-brand performance comparison',
    ],
    tools: ['Looker Studio'],
  },
  {
    id: 'business-performance',
    image: dashboard4,
    width: 881,
    height: 585,
    title: 'Business KPI & Operational Performance',
    period: 'Jan–Dec 2024',
    context:
      'Full-year operational dashboard tracking the sign-up-to-deposit funnel alongside deposit and withdrawal cash flow and turnover.',
    focus: [
      'New sign-ups, first-time deposits, and conversion rate',
      'Deposit and withdrawal amount trends',
      'Deposit, bet, and casino/sport counts with margin and net profit',
    ],
    tools: ['Looker Studio'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * FEATURED PERSONAL PROJECT
 * Content is based on the live app and its public repo (README), checked 18 Dec 2026.
 * ---------------------------------------------------------------------------
 */
export const personalProject: PersonalProjectData = {
  title: 'Gyd’s VLR Comp Builder',
  tagline:
    'A free web tool that scores Valorant team compositions against ranked and pro match data, built outside of employer work.',
  problem:
    'Competitive and casual Valorant teams often pick compositions by instinct rather than by checking how those agent combinations actually perform at a high level.',
  dataSource:
    'Ranked win and pick rates per map from MetaBot.GG, and pro lineups with match records from vlr.gg. Stats, lineups, and the map pool refresh automatically every day.',
  methodology: [
    'Collect agent win rates, pick rates, and pro match results with a daily Python job.',
    'Score each lineup out of 100 on role balance, map fit, agent synergy, utility coverage, and attack and defense strength.',
    'Subtract up to 20 points for gaps, such as a missing role, and show each penalty next to the letter grade.',
    'Rank agents into S–C tiers for each map from win rate, relative pick rate, and map fit.',
    'Suggest the next pick for an incomplete lineup, with the reasons for and against it.',
  ],
  tools: ['Python', 'Web scraping', 'GitHub Actions', 'Next.js'],
  findings: [
    'Agent strength shifts sharply by map, so tiers are set per map. On 18 Dec 2026, Brimstone was C tier on Abyss (40.0% win rate) and S tier on Bind (54.4%).',
    'The in-browser scoring engine matched the Python version on 3,000 random lineups with zero mismatches.',
    'Released as a free public tool: no login is needed to build, score, or save a composition.',
  ],
  // From the Comp score slide: FNATIC's Bind lineup scores 90/100, grade S (18 Dec 2026).
  scoreBreakdown: [
    { category: 'Role balance', score: 25, max: 25 },
    { category: 'Map fit', score: 16, max: 20 },
    { category: 'Agent synergy', score: 17, max: 20 },
    { category: 'Utility coverage', score: 15, max: 15 },
    { category: 'Attack strength', score: 10, max: 10 },
    { category: 'Defense strength', score: 7, max: 10 },
  ],
  // Captured from the live app on 18 Dec 2026, in slideshow order.
  images: [
    {
      src: compScore,
      caption: 'Comp score',
      description:
        'Pick a map and five agents. The lineup is scored out of 100 across six categories and given a letter grade.',
      alt: 'Builder page for the map Bind with five agents picked, scoring 90 out of 100, grade S, with a bar for each of the six categories',
    },
    {
      src: nextPick,
      caption: 'Next-pick suggestions',
      description:
        'While slots are open, it names what the lineup is missing and suggests up to three agents, with reasons for and against.',
      alt: 'Builder page with three agents picked, showing a 6-point penalty for no Sentinel and suggesting Cypher, Sage, or Deadlock with reasons',
    },
    {
      src: proComps,
      caption: 'Pro lineups',
      description:
        'The best pro lineups on each map from the last 120 days, with win–loss records and links to the match videos.',
      alt: 'Pro comps tab for Bind listing FNATIC, All Gamers, Team Vitality, and Sentinels lineups with records, and FNATIC match videos expanded',
    },
    {
      src: presets,
      caption: 'Playstyle presets',
      description:
        'Ready-made lineups by playstyle, built from the strongest ranked agents on the map and already scored.',
      alt: 'Presets tab for Bind with four playstyle lineups, such as Meta Standard and Double Initiator, each with its score',
    },
    {
      src: metaTiers,
      caption: 'Meta tier list',
      description: 'All 30 agents ranked from S to C on each map, with win rate and pick rate. Filter by role or search.',
      alt: 'Tier list for Bind with agents grouped into S, A, B, and C rows, each showing win rate and pick rate',
    },
    {
      src: metaTable,
      caption: 'Meta table',
      description:
        'The same data as a sortable table. Win rate is drawn as distance from 50%, next to pick rate and a composite score.',
      alt: 'Sortable table for Bind with tier, agent, role, win rate, pick rate, and score columns, with bars for win rate and pick rate',
    },
    {
      src: savedComps,
      caption: 'Saved lineups',
      description:
        'Lineups save in the browser with no account. Each can be reopened, copied as a code, or backed up to a file.',
      alt: 'Saved comps page listing three Bind lineups with their grades and scores, plus import and export buttons',
    },
    {
      src: shareCard,
      caption: 'Share card and codes',
      description:
        'A finished lineup exports as an image, or travels as a short code or link that reopens it in the builder.',
      alt: 'Exported image of a Bind lineup showing the five agents, a score of 90 with grade S, the six category bars, and the share code',
    },
  ],
  liveUrl: 'https://vlrcompbuilder.vercel.app',
  repoUrl: 'https://github.com/kimmalicdem/valorant_comp_builder',
};

/**
 * ---------------------------------------------------------------------------
 * EXPERIENCE
 * ---------------------------------------------------------------------------
 */
export const experience: ExperienceItem[] = [
  {
    role: 'Risk & QA Analyst',
    company: 'Aurora Holdings',
    dates: 'Jan 2025 – Present',
    bullets: [
      'Review 30–50 KYC and transaction cases daily, identifying high-risk accounts and reducing fraud-related losses by 40–50% through behavioral and transaction-pattern analysis.',
      'Increased fraud detection accuracy by 20% by refining risk-scoring criteria and flagging suspicious transaction patterns earlier in the review cycle.',
      'Partnered with operations and compliance teams to redesign fraud-review workflows, reducing repeat escalations and strengthening risk-mitigation controls.',
    ],
    tech: ['Risk scoring', 'KYC review', 'Behavioral analysis'],
  },
  {
    role: 'Data Analyst',
    company: 'Central One PH',
    dates: 'Feb 2024 – Dec 2024',
    bullets: [
      'Analyzed 10K+ row transactional datasets daily in SQL and Python, surfacing revenue and retention trends that informed pricing and operational decisions.',
      'Automated recurring reporting workflows in Python, cutting manual reporting time by 30% (about 10 hours a week) and eliminating manual entry errors.',
      'Built executive Power BI and Looker Studio dashboards using advanced SQL (window functions, CASE logic, multi-table joins) to track GMV, conversion, retention, and profitability KPIs for leadership.',
    ],
    tech: ['SQL', 'Python', 'Power BI', 'Looker Studio'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * SKILLS
 * ---------------------------------------------------------------------------
 */
export const skillCategories: SkillCategory[] = [
  {
    category: 'Business intelligence',
    skills: ['Power BI', 'Looker Studio', 'Tableau', 'Executive reporting', 'KPI tracking'],
  },
  {
    category: 'Data analysis',
    skills: ['Revenue and conversion analysis', 'Funnel analytics (NSU → FTD → retention)', 'Trend analysis'],
  },
  {
    category: 'Programming and automation',
    skills: ['Python (Pandas, automation, web scraping, Flet, Tkinter)', 'Data automation'],
  },
  {
    category: 'Databases and SQL',
    skills: ['SQL data modeling', 'PostgreSQL', 'MySQL', 'Trino/Pinot'],
  },
  {
    category: 'Risk and fraud',
    skills: ['Fraud and risk detection', 'KYC review', 'Behavioral risk analysis'],
  },
  {
    category: 'Spreadsheets',
    skills: ['Excel (Advanced)', 'Google Sheets'],
  },
  {
    category: 'Stakeholder skills',
    skills: ['Requirements gathering', 'Stakeholder communication'],
  },
  {
    category: 'Tools and platforms',
    skills: ['Google Workspace', 'Microsoft Office', 'Asana', 'Slack', 'CRM platforms'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * EDUCATION & CERTIFICATIONS
 * ---------------------------------------------------------------------------
 */
export const education = {
  school: 'Bataan Peninsula State University',
  dates: '2019 – 2023',
  degree: 'BS Computer Science (Software Development)',
};

export const certifications: Certification[] = [
  { name: 'Microsoft Excel: BI with Power Query & DAX', issuer: 'Udemy', year: '2024' },
  { name: 'Computer Systems Servicing NC II', issuer: 'TESDA', year: '2024' },
  { name: 'Microsoft Office Associate', issuer: 'Certiport', year: '2023' },
  { name: 'IT Specialist: Network Security & Cybersecurity', issuer: 'Certiport', year: '2022' },
];

/**
 * ---------------------------------------------------------------------------
 * CONTACT / FORM CONFIG
 * ---------------------------------------------------------------------------
 */
export const contactConfig = {
  // Replace with a real Formspree endpoint (https://formspree.io) to accept
  // submissions without a backend, e.g. "https://formspree.io/f/xxxxxxx".
  // Leave empty to fall back to a mailto: link that opens the visitor's email app.
  formspreeEndpoint: '',
  availability:
    'Open to BI Analyst, Data Analyst, and Risk Analytics roles, and to freelance dashboard projects.',
};
