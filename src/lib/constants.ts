/**
 * All portfolio content lives here. Facts come from the original portfolio
 * and the client projects. Client and repository names are deliberately
 * left out — these are confidential client systems.
 *
 * Fill in the optional fields (socials, project links) and the UI picks them
 * up automatically. Empty values are never rendered: no dead buttons.
 */

export const profile = {
  name: 'Malik Momin Amin',
  shortName: 'Malik Momin',
  firstName: 'Malik',
  lastName: 'Momin',
  role: 'Software Engineer',
  /** one-line positioning shown under the name */
  discipline: '.NET Specialist',
  email: 'malikmomin215@gmail.com',
  phone: '9797882526',
  location: 'Srinagar, Jammu & Kashmir',
  locationShort: 'Srinagar, J&K',
  postalCode: '190001',
  timeZone: 'Asia/Kolkata',
  availability: 'Available for full-time software engineering roles',
  intro:
    'Specialised in .NET — APIs, backends and data. With AI-assisted engineering I build whatever a product needs: web apps, mobile apps and tools.',
  languages: ['English', 'Kashmiri', 'Urdu'],
}

/** Rotating phrases in the hero — each one maps to real experience below. */
export const heroRoles = [
  'ASP.NET Core APIs',
  '.NET backends',
  'web & mobile apps',
  'AI-assisted tools',
  'healthcare platforms',
]


export interface SocialLink {
  label: string
  href: string
}

/**
 * Add profile URLs here (e.g. GitHub, LinkedIn). Links with an empty href
 * are filtered out.
 */
export const socials: Array<SocialLink> = [
  { label: 'GitHub', href: '' },
  { label: 'LinkedIn', href: '' },
].filter((s) => s.href.trim() !== '')

/* ------------------------------------------------------------------------- */

export interface Experience {
  title: string
  company: string
  period: string
  /** ISO year-month; used for durations and ordering */
  start: string
  end: string | null
  type: 'Full-time' | 'Internship'
  description: string
  achievements: Array<string>
}

export const experiences: Array<Experience> = [
  {
    title: 'DotNet Developer',
    company: 'Imobisoft',
    period: 'March 2024 - Present',
    start: '2024-03',
    end: null,
    type: 'Full-time',
    description:
      'Core engineer on client platforms in healthcare and passenger transport — serving clinician and admin web portals and patient, carer and driver mobile apps. Designed and developed RESTful Web APIs using ASP.NET Core, and leveraged C# and Entity Framework Core to implement robust data access layers.',
    achievements: [
      'Core contributor to three client platforms in healthcare and passenger transport',
      'Shipped clinical rule checks, transport journey tracking, payments and bulk data imports',
      'Integrated push notifications (Firebase, Expo), SendGrid email and Hangfire scheduled jobs',
      'Improved API performance through asynchronous programming and caching strategies',
      'Built CI/CD pipelines using GitHub Actions',
      'Deployed applications to Azure App Services',
    ],
  },
  {
    title: 'DotNet Developer (Internship)',
    company: 'Imobisoft',
    period: 'Nov 2023 - Feb 2024',
    start: '2023-11',
    end: '2024-02',
    type: 'Internship',
    description:
      'Built and tested RESTful APIs to handle HTTP requests for web applications. Gained proficiency in Git and GitHub for version control.',
    achievements: [
      'Developed web applications using C# and ASP.NET MVC',
      'Worked with SQL Server for database management',
      'Integrated Entity Framework for database interactions',
    ],
  },
  {
    title: 'DotNet Developer (Internship)',
    company: 'The Digital London',
    period: 'Aug 2023 - Oct 2023',
    start: '2023-08',
    end: '2023-10',
    type: 'Internship',
    description:
      'Developed web applications using C# and ASP.NET MVC. Worked with SQL Server for database management and queries.',
    achievements: [
      'Built RESTful APIs for web applications',
      'Collaborated on projects using Git and GitHub',
      'Gained experience in version control workflows',
    ],
  },
]

/* ------------------------------------------------------------------------- */

export type SkillCategory = 'Backend' | 'Data' | 'Cloud & DevOps' | 'Tooling' | 'AI-assisted'

export interface Skill {
  name: string
  /** short glyph shown on the card */
  glyph: string
  category: SkillCategory
  description: string
}

export const skillCategories: Array<SkillCategory> = [
  'Backend',
  'Data',
  'Cloud & DevOps',
  'Tooling',
  'AI-assisted',
]

export const skills: Array<Skill> = [
  { name: 'C#', glyph: 'C#', category: 'Backend', description: 'Primary language for APIs, web applications and data access layers.' },
  { name: 'ASP.NET Core', glyph: 'Core', category: 'Backend', description: 'RESTful Web APIs, tuned with asynchronous programming and caching.' },
  { name: 'ASP.NET MVC', glyph: 'MVC', category: 'Backend', description: 'Server-rendered web applications built with C#.' },
  { name: 'Web API', glyph: 'API', category: 'Backend', description: 'Secure HTTP endpoints connecting client applications to server-side services.' },
  { name: 'SQL Server', glyph: 'SQL', category: 'Data', description: 'Database management and queries for web applications.' },
  { name: 'Entity Framework', glyph: 'EF', category: 'Data', description: 'EF Core data access layers and database interactions.' },
  { name: 'Microsoft Azure', glyph: 'Az', category: 'Cloud & DevOps', description: 'Deploying and hosting applications on Azure App Services.' },
  { name: 'GitHub', glyph: 'GH', category: 'Cloud & DevOps', description: 'Version control workflows and CI/CD pipelines with GitHub Actions.' },
  { name: 'Visual Studio', glyph: 'VS', category: 'Tooling', description: 'Day-to-day IDE for building and debugging .NET solutions.' },
  { name: 'Claude Code', glyph: 'CC', category: 'AI-assisted', description: 'Agentic coding that lets me build beyond .NET — web, mobile and tools — with every change reviewed.' },
  { name: 'OpenCode', glyph: 'OC', category: 'AI-assisted', description: 'Terminal-based AI coding agent in the day-to-day workflow.' },
]

export interface SoftSkill {
  name: string
  description: string
}

export const softSkills: Array<SoftSkill> = [
  {
    name: 'Problem Solving',
    description:
      'Strong analytical thinker with structured approach to debugging',
  },
  {
    name: 'Team Collaboration',
    description:
      'Works well in cross-functional teams and supports peer reviews',
  },
  {
    name: 'Adaptability',
    description:
      'Quick to learn new technologies and flexible with changing requirements',
  },
  {
    name: 'Continuous Learning',
    description:
      'Committed to staying updated with modern development practices',
  },
]

/* ------------------------------------------------------------------------- */

export type ProjectVisual = 'transport' | 'clinical' | 'nutrition' | 'inventory'

export interface Project {
  slug: string
  title: string
  /** sector / kind of product */
  category: string
  /** context line — client work is described, never named */
  context: string
  period: string
  role: string
  summary: string
  description: string
  /** what I built */
  highlights: Array<string>
  stack: Array<string>
  metrics: Array<{ value: string; label: string }>
  visual: ProjectVisual
  featured?: boolean
  /** optional — rendered only when set */
  liveUrl?: string
  repoUrl?: string
}

export const projects: Array<Project> = [
  {
    slug: 'transport',
    title: 'School & University Transport Platform',
    category: 'Passenger transport · Operations',
    context: 'Client platform · Imobisoft',
    period: 'Mar 2025 — Present',
    role: 'Core backend engineer',
    summary:
      'The operations backbone for a passenger-transport operator: routes, drivers, vehicles, school and university passengers, live journeys and payments.',
    description:
      'A .NET 8 platform powering an admin web portal and mobile apps for drivers, parents and university members. It models routes, stops, timetables and academic calendars, records every journey in real time and handles passenger payments end to end.',
    highlights: [
      'Live journey logging — stop scans, missed-stop detection, manual visits and device tracking',
      'Separate school and university modules with their own dashboards, calendars and member journeys',
      'Bulk CSV / Excel client imports covering payments and financial information',
      'Route payment schemes with instalments, per-day pricing and overdue tracking',
      'Lost-pass and lost-property workflows with admin alerts',
      'Reporting exports in Excel, CSV and PDF; scheduled emails and push notifications',
    ],
    stack: ['.NET 8', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Hangfire', 'Firebase / Expo', 'SendGrid', 'Azure Blob', 'GitHub Actions'],
    metrics: [
      { value: '.NET 8', label: 'Platform' },
      { value: 'Web + mobile', label: 'Clients served' },
      { value: 'School & uni', label: 'Passenger types' },
    ],
    visual: 'transport',
    featured: true,
  },
  {
    slug: 'clinical',
    title: 'Clinical Medication Titration Platform',
    category: 'Healthcare · Clinical workflow',
    context: 'Client platform · Imobisoft',
    period: 'Aug 2025 — Jul 2026',
    role: 'Backend engineer',
    summary:
      'Backend for a clinician web portal and a patient mobile app that guide medication titration through structured, rule-driven phases.',
    description:
      'Patients log daily health readings from a mobile app; a rules engine evaluates blood pressure, heart rate and lab results to choose the right assessment path, and clinicians accept, amend or monitor the outcome.',
    highlights: [
      'Clinical rule checks — kidney-function thresholds, comorbidity and medication checks — across every assessment path and phase',
      'Accept / amend / monitor flow for assessment results, with patient messages and push notifications',
      'Mobile daily health records with weight tracking, date validation and prescribed-medication views',
      'Medicine and dosage rules, plus email alerts to clinicians when patients submit records',
    ],
    stack: ['.NET 8', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Identity + JWT', 'FluentValidation', 'Firebase', 'Serilog'],
    metrics: [
      { value: '.NET 8', label: 'Platform' },
      { value: 'Web + mobile', label: 'Clients served' },
      { value: 'Rule-driven', label: 'Assessments' },
    ],
    visual: 'clinical',
  },
  {
    slug: 'nutrition',
    title: 'PKU Dietary Management Platform',
    category: 'Healthcare · Patient & carer app',
    context: 'Client platform · Imobisoft',
    period: 'Feb 2024 — Present',
    role: 'Backend engineer',
    summary:
      'API for a patient-and-carer mobile app and clinician portal that support low-protein dietary management for PKU (phenylketonuria).',
    description:
      'Families track food and protein intake against personal limits, while clinicians run structured assessments. The API serves the food database, exchange calculations, questionnaires, documents and notifications.',
    highlights: [
      'Food database with protein values, exchange boxes and multi-exchange foods for the mobile app',
      'Protein-intake limits linked to carers, with carer-to-patient account linking',
      'Assessment questionnaires exported to PDF and Word',
      'Migrated email to SendGrid with redesigned HTML templates and a website form endpoint',
      'Push notifications via Firebase Cloud Messaging, scheduled with Hangfire',
    ],
    stack: ['.NET 6', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Hangfire', 'Firebase', 'SendGrid', 'iText / OpenXML'],
    metrics: [
      { value: '.NET 6', label: 'Platform' },
      { value: 'Patients & carers', label: 'Users' },
      { value: 'PDF & Word', label: 'Exports' },
    ],
    visual: 'nutrition',
  },
  {
    slug: 'inventory',
    title: 'Stock & Inventory Management System',
    category: 'Operations · Web application',
    context: 'Project',
    period: 'Web application',
    role: 'Developer',
    summary:
      'Inventory tracking and management across multiple locations, with real-time updates and analytics.',
    description:
      'Developed a comprehensive system using ASP.NET Core and C# to streamline inventory tracking and management across multiple locations with real-time updates and analytics.',
    highlights: ['Multi-location tracking', 'Real-time updates', 'Analytics'],
    stack: ['ASP.NET Core', 'C#'],
    metrics: [],
    visual: 'inventory',
    liveUrl: '',
    repoUrl: '',
  },
]

/* ------------------------------------------------------------------------- */

export interface Education {
  degree: string
  institution: string
  percentage: string
}

export const education: Array<Education> = [
  {
    degree: 'B.Tech in Electronics & Communication',
    institution: 'Govt College of Engineering & Technology Safapora Ganderbal',
    percentage: '70%',
  },
  {
    degree: 'Higher Secondary',
    institution: 'S. P Higher Secondary School',
    percentage: 'Completed',
  },
  {
    degree: 'Matriculation',
    institution: 'St. Pauls International Academy',
    percentage: 'Completed',
  },
]

/* ------------------------------------------------------------------------- */

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

/** Shown in the desktop pill — the mobile menu lists everything. */
export const primaryNavigation = navigation.filter((n) =>
  ['about', 'work', 'experience', 'skills', 'contact'].includes(n.id),
)
