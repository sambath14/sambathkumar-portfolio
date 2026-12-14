export interface HeroStat {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
  detail: string;
  accent: 'violet' | 'cyan';
}

export interface LiveApp {
  id: string;
  name: string;
  tagline: string;
  category: string;
  platformLabel: string;
  accent: 'violet' | 'cyan';
  stack: string[];
  summary: string;
  highlights: string[];
  architectureNotes: string[];
  appStoreUrl: string;
  playStoreUrl: string;
  /** TODO: Add optional app screenshot path inside /public/screens/ */
  screenshotUrl: string;
}

export interface MorningPailChapter {
  id: 'problem' | 'solution' | 'product' | 'capabilities' | 'architecture';
  step: string;
  title: string;
  subtitle: string;
}

export interface OtherProject {
  id: string;
  name: string;
  category: string;
  releaseBadge: string;
  accent: 'violet' | 'cyan';
  stack: string[];
  summary: string;
  highlights: string[];
  architectureNotes: string[];
  /** TODO: Optional repo or live case study URL (hidden while empty) */
  caseStudyUrl: string;
}

export interface AdminPanelItem {
  id: string;
  name: string;
  domain: string;
  summary: string;
  stack: string[];
  capabilities: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'violet' | 'cyan';
  items: { name: string; primary?: boolean }[];
}

export interface AiWorkflowPillar {
  id: string;
  title: string;
  description: string;
  practices: string[];
  accent: 'violet' | 'cyan';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  accent: 'violet' | 'cyan';
  bullets: string[];
}

export interface EngineeringDeepDive {
  id: string;
  category: string;
  title: string;
  summary: string;
  accent: 'violet' | 'cyan';
  highlights: string[];
  backoffSteps?: { attempt: number; delay: string; jitter: string }[];
  schemaExample?: string;
}

export interface VerificationClaim {
  id: string;
  text: string;
  verified: boolean;
}

export const PROFILE = {
  name: 'Sambathkumar S',
  role: 'Full Stack & React Native Developer',
  location: 'Chennai, India',
  relocation: 'Open to Chennai, Bangalore, Remote & Relocation',
  availability: 'Available immediately',
  headline:
    'Full Stack Developer | I build mobile apps, web dashboards and backends - and ship them to the stores.',
  subline: 'React Native · React.js · Node.js · PostgreSQL/MongoDB · AI-assisted development',
  bio: '2.5 years shipping cross-platform Android & iOS applications with React Native CLI, RBAC React.js operations panels, and Node.js REST APIs backed by PostgreSQL, MongoDB, and Firebase.',

  // Real verified contact details
  phoneDisplay: '+91 96982 66609',
  phoneHref: 'tel:+919698266609',
  whatsappUrl: 'https://wa.me/919698266609',
  whatsappDefaultMessage:
    'Hi Sambathkumar, I reviewed your developer portfolio and would like to connect regarding an opportunity.',
  email: 'sambath14kumar@gmail.com',
  linkedinLabel: 'linkedin.com/in/sambathkumar14',
  linkedinUrl: 'https://linkedin.com/in/sambathkumar14',

  // TODO: Place your headshot at public/avatar.jpg (renders neutral "SS" initials badge while missing)
  avatarUrl: '/avatar.jpg',
  // TODO: Place your app screenshot at public/screens/hero-app.png and set '/screens/hero-app.png'
  heroPhoneScreenshotUrl: '',
  // TODO: Add your GitHub profile URL (button hidden while empty)
  githubUrl: '',
  // TODO: Place your PDF resume at public/resume.pdf and set '/resume.pdf' (button hidden while empty)
  resumePdfUrl: '',
};

export const HERO_STATS: HeroStat[] = [
  {
    id: 'exp',
    value: '2.5 yrs',
    label: 'Experience',
    detail: 'Production Mobile, Web & APIs',
    accent: 'violet',
  },
  {
    id: 'stores',
    value: '4',
    numericTarget: 4,
    suffix: '',
    label: 'Live Store Apps',
    detail: 'Shipped to Play Store & App Store',
    accent: 'cyan',
  },
  {
    id: 'platforms',
    value: 'Android + iOS',
    label: 'Dual Platform',
    detail: 'React Native CLI Native Builds',
    accent: 'violet',
  },
  {
    id: 'fullstack',
    value: 'Full Stack',
    label: 'RN + React + Node',
    detail: 'Mobile, RBAC Dashboards & SQL/NoSQL',
    accent: 'cyan',
  },
];

export const LIVE_APPS_META = {
  eyebrow: 'Shipped to Google Play & Apple App Store',
  title: '4 Live Store Apps',
  description:
    'Production Android and iOS releases built or stabilized with React Native CLI and verified live on both public app stores.',
};

export const LIVE_STORE_APPS: LiveApp[] = [
  {
    id: 'vow-stays',
    name: 'VOW Stays',
    tagline: 'Multi-slot & full-day hotel booking platform',
    category: 'Hospitality · Consumer App',
    platformLabel: 'Android & iOS Live',
    accent: 'violet',
    stack: ['React Native CLI', 'Razorpay', 'Google Maps', 'Meta SDK'],
    summary:
      'Boutique hotel stay booking mobile app supporting both hourly multi-slot and full-day bookings with dynamic room availability, Razorpay checkout, Google Maps location search, and Meta SDK attribution.',
    highlights: [
      'Hourly multi-slot & full-day booking workflows',
      'Razorpay payment gateway checkout integration',
      'Google Maps proximity discovery & venue navigation',
      'Meta SDK conversion event tracking',
    ],
    architectureNotes: [
      'Built custom slot-selection matrices enforcing conflict-free booking windows across hourly and overnight stays.',
      'Integrated Razorpay checkout flows with server-verified order confirmation and booking state sync.',
      'Wired Google Maps location services and Meta SDK funnel telemetry across Android and iOS builds.',
    ],
    appStoreUrl: 'https://apps.apple.com/us/app/vow-stays/id6758769590',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.vow_user',
    // TODO: Place VOW Stays screenshot at public/screens/vow-stays.png and set '/screens/vow-stays.png'
    screenshotUrl: '',
  },
  {
    id: 'knf-was-sg',
    name: 'KNF WAS@SG',
    tagline: 'IoT weather-alert tower companion app (Singapore)',
    category: 'IoT & Public Safety',
    platformLabel: 'Android & iOS Live',
    accent: 'cyan',
    stack: ['React Native CLI', 'Firebase FCM', 'REST API', 'IoT Companion'],
    summary:
      'Companion mobile application for IoT weather-alert towers deployed in Singapore, delivering high-priority Firebase Cloud Messaging (FCM) weather push alerts and hardware companion REST workflows.',
    highlights: [
      'High-priority FCM weather & emergency push alerts',
      'IoT weather-alert tower companion workflows via REST API',
      'Field status checks & diagnostic controls',
      'Cross-platform Android & iOS production release',
    ],
    architectureNotes: [
      'Configured high-priority FCM notification channels for reliable alert delivery across iOS and Android lifecycle states.',
      'Built REST API synchronization for weather tower device pairing, alert history, and field diagnostics.',
      'Coordinated release validation for Singapore public-alert hardware workflows.',
    ],
    appStoreUrl: 'https://apps.apple.com/in/app/knf-was-sg/id6742532381',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.simlian',
    // TODO: Place KNF WAS@SG screenshot at public/screens/knf-was-sg.png and set '/screens/knf-was-sg.png'
    screenshotUrl: '',
  },
  {
    id: 'kadugudabba-user',
    name: 'Kadugudabba User',
    tagline: 'iOS maintenance, bug resolution & store deployment',
    category: 'Consumer App · iOS Release',
    platformLabel: 'Android & iOS Live',
    accent: 'violet',
    stack: ['React Native CLI', 'Xcode', 'iOS Maintenance', 'App Store Release'],
    summary:
      'Took ownership of iOS stabilization, layout and navigation bug resolution, and App Store release packaging to keep production builds healthy across modern iOS devices.',
    highlights: [
      'iOS bug diagnosis and layout parity fixes',
      'Xcode native build & signing stabilization',
      'TestFlight validation through App Store approval',
      'Production support alongside Android counterpart',
    ],
    architectureNotes: [
      'Resolved iOS-specific UI clipping, safe-area inset issues, and navigation state edge cases.',
      'Cleaned up native iOS dependencies and provisioning profiles for repeatable App Store Connect submissions.',
    ],
    appStoreUrl: 'https://apps.apple.com/in/app/kadugudabba/id6765883286',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ninos.kadugudabbaUser',
    // TODO: Place Kadugudabba User screenshot at public/screens/kadugudabba-user.png and set '/screens/kadugudabba-user.png'
    screenshotUrl: '',
  },
  {
    id: 'kadugudabba-elite',
    name: 'Kadugudabba Elite',
    tagline: 'iOS bug diagnostics & App Store submission',
    category: 'Partner App · iOS Release',
    platformLabel: 'Android & iOS Live',
    accent: 'cyan',
    stack: ['React Native CLI', 'Xcode', 'iOS Diagnostics', 'App Store Review'],
    summary:
      'Diagnosed iOS runtime defects, stabilized push notification and caching behavior, and guided the partner application through App Store review and public release.',
    highlights: [
      'iOS crash & runtime defect investigation',
      'Notification handler & native module fixes',
      'Apple App Store review compliance & submission',
      'Cross-platform release parity with Android',
    ],
    architectureNotes: [
      'Traced iOS-specific runtime crashes in push notification listeners and native asset handling.',
      'Executed release verification in Xcode and managed App Store review metadata and build delivery.',
    ],
    appStoreUrl: 'https://apps.apple.com/in/app/kadugudabba-elite/id6766497192',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ninos.kadugudabbaelite',
    // TODO: Place Kadugudabba Elite screenshot at public/screens/kadugudabba-elite.png and set '/screens/kadugudabba-elite.png'
    screenshotUrl: '',
  },
];

export const MORNINGPAIL_CASE_STUDY = {
  badge: 'Full-stack case study project',
  title: 'MorningPail — Farm-to-Door Daily Milk & Essentials Platform',
  subtitle:
    'End-to-end mobile customer app, delivery rider app, React admin CRM, and Node.js + PostgreSQL backend engineered for early-morning subscription commerce.',
  chapters: [
    {
      id: 'problem',
      step: '01',
      title: 'The Problem',
      subtitle: 'Daily ordering friction',
    },
    {
      id: 'solution',
      step: '02',
      title: 'The Solution',
      subtitle: 'Automated pre-dawn fulfillment',
    },
    {
      id: 'product',
      step: '03',
      title: 'The Product',
      subtitle: 'Customer, Admin CRM & Rider apps',
    },
    {
      id: 'capabilities',
      step: '04',
      title: 'Core Capabilities',
      subtitle: 'Wallet, IST cutoff & offline POD',
    },
    {
      id: 'architecture',
      step: '05',
      title: 'Architecture',
      subtitle: 'Mobile, CRM, API & PostgreSQL',
    },
  ] as MorningPailChapter[],
  problem: {
    heading: 'Households forget to order milk & daily essentials before sleeping',
    description:
      'Daily staples like milk, curd, and fresh produce require repetitive late-night checkouts. Missing a manual order means waking up without morning essentials, while fragmented vendor coordination makes quality consistency hard.',
    painPoints: [
      'Repeated daily manual ordering leads to missed morning deliveries',
      'Prepaid deductions before delivery erode customer trust when items are out of stock',
      'Riders in low-network apartments need offline delivery queues and verifiable proof',
    ],
  },
  solution: {
    heading: 'Automated subscriptions & one-time orders sourced directly from farmers',
    description:
      'MorningPail pairs flexible recurring schedules (daily, alternate days, custom weekdays) with one-time cart top-ups delivered before customers wake up, sourced directly from partner farmers and managed through a centralized operations CRM.',
    pillars: [
      'Direct farmer sourcing catalog with subscription and one-time order modes',
      'Automated nightly batch locking aligned to an IST delivery cutoff',
      'Dedicated apps for Customers, Operations Admins, and Morning Delivery Riders',
    ],
  },
  productScreens: [
    {
      id: 'customer',
      label: 'Customer App',
      role: 'React Native CLI',
      sampleBadge: 'Sample data',
      highlights: [
        'Manage daily milk & essentials subscriptions',
        'Pause, skip, or add one-time items before IST cutoff',
        'Wallet balance status with FCM low-balance alerts',
      ],
      previewRows: [
        { title: 'Farm Fresh Milk · Sample Subscription', meta: 'Daily · Morning slot' },
        { title: 'One-Time Add-on · Sample Item', meta: 'Editable before IST cutoff' },
        { title: 'Prepaid Wallet · Charged on delivery', meta: 'Low-balance FCM alert active' },
      ],
    },
    {
      id: 'admin',
      label: 'Admin CRM',
      role: 'React + Vite + Tailwind',
      sampleBadge: 'Sample data',
      highlights: [
        'Farmer procurement batches & SKU pricing',
        'Promotional offers, coupon rules & wallet adjustments',
        'Route sheets, delivery proof audits & customer support',
      ],
      previewRows: [
        { title: 'Morning Dispatch Batch · Sample Zone', meta: 'Cutoff locked (IST)' },
        { title: 'Wallet & Offers Engine · Sample Rule', meta: 'Debit only on POD' },
        { title: 'Proof of Delivery Audit · Sample Log', meta: 'Photo + GPS verified' },
      ],
    },
    {
      id: 'rider',
      label: 'Rider App',
      role: 'Offline-Resilient Mobile',
      sampleBadge: 'Sample data',
      highlights: [
        'Doorstep route checklist cached for offline basements',
        'Photo + GPS proof-of-delivery (POD) capture',
        'Automatic background sync when signal returns',
      ],
      previewRows: [
        { title: 'Route Stop · Sample Apartment', meta: 'Offline queue ready' },
        { title: 'POD Capture · Photo + GPS stamp', meta: 'Triggers wallet settlement' },
        { title: 'Sync Queue · Pending uploads', meta: 'Retries on reconnect' },
      ],
    },
  ],
  capabilities: [
    {
      title: 'Wallet Charged Only on Delivery',
      description:
        'Prepaid wallet balances are debited only after a delivery is confirmed, keeping customer billing transparent.',
    },
    {
      title: 'IST Delivery Cutoff Enforcement',
      description:
        'Server-side Indian Standard Time (IST) cutoff freezes next-morning route manifests cleanly before procurement.',
    },
    {
      title: 'Targeted Offers & Promos',
      description:
        'Configurable discounts, trial packs, and wallet cashback offers managed from the React Admin CRM.',
    },
    {
      title: 'Rider App with Offline Sync',
      description:
        'Delivery partners can complete doorstep stops in weak-signal zones and sync queued updates automatically.',
    },
    {
      title: 'Photo + GPS Proof of Delivery',
      description:
        'Each drop captures doorstep photo evidence and GPS coordinates to eliminate missing-parcel disputes.',
    },
    {
      title: 'Low-Wallet FCM Push Alerts',
      description:
        'Automated Firebase Cloud Messaging notifications remind subscribers to recharge before their next delivery.',
    },
  ],
  architecture: {
    summary:
      'React Native app <-> Node.js/Express REST API on Render <-> PostgreSQL; React + Vite + Tailwind admin CRM; FCM push.',
    nodes: [
      {
        title: 'React Native CLI App',
        role: 'Customer & Rider Clients',
        detail: 'Subscriptions, wallet view, offline rider queue, photo & GPS POD capture',
        accent: 'violet' as const,
      },
      {
        title: 'Node.js / Express REST API',
        role: 'Hosted on Render',
        detail: 'JWT auth, IST cutoff scheduler, delivery-triggered wallet ledger, offer rules',
        accent: 'cyan' as const,
      },
      {
        title: 'PostgreSQL Database',
        role: 'Transactional Ledger',
        detail: 'ACID wallet transactions, subscription schedules, products, POD audit trail',
        accent: 'violet' as const,
      },
      {
        title: 'React + Vite + Tailwind CRM & FCM',
        role: 'Ops Console & Push Engine',
        detail: 'Admin operations CRM plus Firebase FCM low-balance & delivery alerts',
        accent: 'cyan' as const,
      },
    ],
  },
  links: {
    // TODO: Add your MorningPail walkthrough video URL (hidden while empty)
    demoVideoUrl: '',
    // TODO: Add your MorningPail live Admin CRM URL (hidden while empty)
    liveCrmUrl: '',
    // TODO: Add your MorningPail GitHub repository URL (hidden while empty)
    githubRepoUrl: '',
    // TODO: Add your MorningPail Android APK download URL (hidden while empty)
    apkDownloadUrl: '',
  },
};

export const OTHER_PROJECTS: OtherProject[] = [
  {
    id: 'ziro',
    name: 'ZIRO',
    category: 'Hotel Booking & Subscriptions',
    releaseBadge: 'Production Client Ecosystem',
    accent: 'violet',
    stack: ['React Native CLI', 'Razorpay', 'Google Maps', 'Firebase', 'React.js Admin'],
    summary:
      'Full hotel booking and owner subscription ecosystem spanning Guest, Hotel Owner, and Super Admin workflows with Razorpay recurring subscriptions and Google Maps proximity discovery.',
    highlights: [
      'Guest, Hotel Owner, and Super Admin multi-role workflows',
      'Razorpay recurring owner subscription plans',
      'Google Maps proximity search & Firebase notifications',
      'Dedicated React.js RBAC administration panel',
    ],
    architectureNotes: [
      'Built separate Guest and Hotel Partner React Native CLI flows backed by shared UI primitives.',
      'Implemented Razorpay subscription plan workflows and webhook-synced owner entitlements.',
    ],
    // TODO: Add optional ZIRO case study link if published
    caseStudyUrl: '',
  },
  {
    id: 'ollo-ride',
    name: 'OLLO Ride',
    category: 'Real-Time Ride-Hailing',
    releaseBadge: 'Client Production App',
    accent: 'cyan',
    stack: ['React Native CLI', 'Socket.IO', 'Google Maps', 'Dispatch Panel'],
    summary:
      'Ride-hailing mobile app powered by Socket.IO real-time ride states, custom exponential-backoff socket reconnection for network drops, Google Maps live routing, and an operations dispatch dashboard.',
    highlights: [
      'Socket.IO bi-directional ride dispatch lifecycle',
      'Exponential-backoff reconnection with queued state replay',
      'Google Maps live route polylines & fare calculation',
      'Back-office dispatch & fare configuration panel',
    ],
    architectureNotes: [
      'Engineered Socket.IO reconnection recovery (1s to 16s cap with jitter) to keep ride state resilient across signal drops.',
      'Synced live driver positions and route updates on Google Maps.',
    ],
    // TODO: Add optional OLLO Ride case study link if published
    caseStudyUrl: '',
  },
  {
    id: 'abs-courier',
    name: 'ABS Courier',
    category: 'Logistics & Invoicing',
    releaseBadge: 'Internal, not publicly released',
    accent: 'violet',
    stack: ['React Native CLI', 'React.js Admin', 'Offline POD', 'PDF Invoicing'],
    summary:
      'Internal enterprise courier application and dispatcher console managing shipments, import/export manifests, dimensional billing, PDF invoicing, and offline-resilient proof of delivery.',
    highlights: [
      'Barcode shipment scanning & import/export manifests',
      'Automated volumetric tariff & PDF invoice workflows',
      'Offline-capable proof-of-delivery capture',
      'Dispatcher command panel for rider assignment',
    ],
    architectureNotes: [
      'Built field courier workflows for barcode verification and offline delivery proof queues.',
      'Connected mobile operations with a React.js dispatcher & invoicing portal.',
    ],
    caseStudyUrl: '',
  },
  {
    id: 'jayachandran-trespassing',
    name: 'Jayachandran Trespassing Control',
    category: 'IoT Camera Trespass Admin',
    releaseBadge: 'Enterprise Web Panel',
    accent: 'cyan',
    stack: ['React.js', 'Redux Toolkit', 'IoT Camera Telemetry', 'RBAC'],
    summary:
      'Web security operations panel for IoT perimeter cameras, enabling real-time trespass alert triage, vehicle allowlists, restricted-zone authorization, and security dispatch.',
    highlights: [
      'IoT camera trespass detection alert dashboard',
      'Restricted perimeter zone & vehicle authorization rules',
      'Security guard dispatch & audit logs',
      'Role-based access gating across operator tiers',
    ],
    architectureNotes: [
      'Built centralized camera alert triage grids and instant perimeter escalation controls in React.js + Redux Toolkit.',
    ],
    caseStudyUrl: '',
  },
  {
    id: 'jayachandran-vendor',
    name: 'Jayachandran Vendor Admin',
    category: 'Vendor, Accounts & Finance RBAC',
    releaseBadge: 'Enterprise Web Panel',
    accent: 'violet',
    stack: ['React.js', 'Vite', 'Schema-Driven Forms', 'RBAC'],
    summary:
      'Multi-role supplier, accounts, and finance portal governing vendor onboarding, purchase orders, invoice dispute workflows, ledger reconciliation, and strict RBAC permissions.',
    highlights: [
      'Vendor onboarding, PO tracking & invoice workflows',
      'Accounts & finance ledger reconciliation views',
      'Department-level Role-Based Access Control (RBAC)',
      'Schema-driven form engine for rapid module delivery',
    ],
    architectureNotes: [
      'Implemented strict route and component-level RBAC guards separating finance, procurement, and supplier portals.',
    ],
    caseStudyUrl: '',
  },
];

export const ADMIN_PANELS: AdminPanelItem[] = [
  {
    id: 'trespassing-control',
    name: 'Jayachandran Trespassing Control',
    domain: 'IoT Camera Trespass Detection',
    summary: 'Live perimeter alerts, vehicle allowlists, and security guard dispatch workflows.',
    stack: ['React.js', 'Redux Toolkit', 'RBAC'],
    capabilities: [
      'IoT camera violation feed triage',
      'Restricted area authorization workflows',
      'Guard alerting & event audit history',
    ],
  },
  {
    id: 'vendor-portal',
    name: 'Jayachandran Vendor Admin',
    domain: 'Vendor, Accounts & Finance RBAC',
    summary: 'Supplier management, purchase orders, ledger reconciliation, and invoice disputes.',
    stack: ['React.js', 'Vite', 'Schema Forms'],
    capabilities: [
      'Strict RBAC across finance & procurement roles',
      'Dynamic JSON-schema form validation',
      'Accounting ledger reconciliation exports',
    ],
  },
  {
    id: 'abs-dispatcher',
    name: 'ABS Courier Dispatcher',
    domain: 'Shipments & Invoicing',
    summary: 'Shipment routing, barcode manifest generation, rider assignment, and PDF invoices.',
    stack: ['React.js', 'Real-time Sockets', 'PDF Billing'],
    capabilities: [
      'Live shipment & rider dispatch board',
      'Import/export customs milestone tracking',
      'Automated PDF waybill & invoice export',
    ],
  },
  {
    id: 'ziro-admin',
    name: 'ZIRO Admin',
    domain: 'Hospitality & Subscriptions',
    summary: 'Hotel partner onboarding, Razorpay owner subscriptions, and payout settlements.',
    stack: ['React.js', 'RBAC', 'Razorpay'],
    capabilities: ['Partner KYC & subscription tier management', 'Booking & settlement audits'],
  },
  {
    id: 'vow-admin',
    name: 'VOW Admin',
    domain: 'Hotel Slot Inventory',
    summary: 'Multi-slot and full-day inventory matrices, dynamic rate cards, and funnel tracking.',
    stack: ['React.js', 'Dynamic Pricing', 'Meta Telemetry'],
    capabilities: ['Hourly slot overrides & rate rules', 'Booking telemetry & conversion review'],
  },
  {
    id: 'ollo-admin',
    name: 'OLLO Admin',
    domain: 'Fleet Dispatch & Fares',
    summary: 'Live driver map monitoring, fare matrix rules, and trip escalation controls.',
    stack: ['React.js', 'Socket.IO', 'Google Maps'],
    capabilities: ['Live fleet status on Google Maps', 'Configurable fare slabs & commissions'],
  },
  {
    id: 'knf-console',
    name: 'KNF WAS Console',
    domain: 'IoT Siren Telemetry',
    summary: 'Web telemetry console for Singapore weather alert towers and FCM diagnostic alerts.',
    stack: ['React.js', 'FCM', 'IoT Diagnostics'],
    capabilities: ['Tower connectivity & health overview', 'Diagnostic alert broadcast logs'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    subtitle: 'Cross-platform native mobile & fast SPAs',
    accent: 'violet',
    items: [
      { name: 'React Native CLI', primary: true },
      { name: 'React.js', primary: true },
      { name: 'TypeScript', primary: true },
      { name: 'JavaScript (ES6+)' },
      { name: 'Redux Toolkit' },
      { name: 'Tailwind CSS' },
      { name: 'Vite' },
      { name: 'React Router' },
      { name: 'Zustand' },
      { name: 'MMKV & FlatList Tuning' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Real-Time',
    subtitle: 'APIs, sockets, auth & access control',
    accent: 'cyan',
    items: [
      { name: 'Node.js', primary: true },
      { name: 'Express', primary: true },
      { name: 'Fastify' },
      { name: 'REST APIs', primary: true },
      { name: 'Socket.IO / WebSockets', primary: true },
      { name: 'JWT Auth' },
      { name: 'RBAC' },
      { name: 'Schema-Driven Forms' },
    ],
  },
  {
    id: 'data-cloud',
    title: 'Data, Cloud & SDKs',
    subtitle: 'Databases, push alerts, payments & native tooling',
    accent: 'violet',
    items: [
      { name: 'PostgreSQL', primary: true },
      { name: 'MongoDB', primary: true },
      { name: 'Firebase (Auth, Firestore, FCM)', primary: true },
      { name: 'Razorpay' },
      { name: 'Google Maps API' },
      { name: 'Meta SDK & ZEGOCLOUD' },
      { name: 'Render' },
      { name: 'Git, Xcode & Android Studio' },
    ],
  },
];

export const AI_WORKFLOW = {
  eyebrow: 'AI-Assisted Engineering Workflow',
  title: 'AI-First Engineering Workflow',
  subtitle:
    'I use AI tools daily to plan architecture, write and review code, debug faster and ship cleaner - while I still own every design decision.',
  tools: [
    { name: 'Claude', role: 'Architecture reasoning, refactoring & edge-case analysis' },
    { name: 'GitHub Copilot', role: 'In-editor boilerplate, TypeScript types & test scaffolding' },
    { name: 'ChatGPT', role: 'Rapid API exploration, SQL query validation & documentation' },
  ],
  pillars: [
    {
      id: 'planning',
      title: 'Architecture & Planning',
      description:
        'Rapidly stress-test database schemas, state transitions, and RBAC permission matrices before writing implementation code.',
      practices: ['Schema & API contract drafting', 'Edge-case state mapping', 'IST & ledger invariant checks'],
      accent: 'violet' as const,
    },
    {
      id: 'debugging',
      title: 'Code Review & Debugging',
      description:
        'Accelerate root-cause triage across Xcode build logs, Android Gradle conflicts, and asynchronous race conditions.',
      practices: ['Native iOS/Android log diagnosis', 'Pre-PR security & leak review', 'Socket reconnect trace analysis'],
      accent: 'cyan' as const,
    },
    {
      id: 'delivery',
      title: 'Faster Delivery with Tests & Docs',
      description:
        'Generate clean API contract docs, unit test coverage, and release checklists so small teams ship predictably.',
      practices: ['Type-safe API clients', 'Validation & test scaffolding', 'Maintainable handoff docs'],
      accent: 'violet' as const,
    },
  ] as AiWorkflowPillar[],
};

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'ninos',
    period: 'Oct 2024 – Nov 2026',
    role: 'Frontend Developer (React Native & React.js)',
    company: 'Ninos IT Solutions',
    location: 'Chennai, India',
    accent: 'violet',
    bullets: [
      'Built and shipped commercial React Native CLI applications across Google Play Store and Apple App Store.',
      'Engineered 7 React.js administrative dashboards featuring Role-Based Access Control (RBAC) and dynamic forms.',
      'Led iOS build stabilization, native dependency debugging, and Apple App Store review approvals.',
      'Migrated local key-value storage to MMKV and tuned FlatList performance for mid-tier Android hardware.',
    ],
  },
  {
    id: 'og-software',
    period: 'May 2024 – Oct 2024',
    role: 'Frontend Developer (React Native)',
    company: 'OG Software Solutions',
    location: 'Chennai, India',
    accent: 'cyan',
    bullets: [
      'Developed reusable cross-platform UI components for Android and iOS React Native CLI applications.',
      'Integrated RESTful APIs with Axios interceptors, persistent JWT token handling, and local caching.',
      'Improved feed scrolling smoothness and memory usage on budget Android devices.',
    ],
  },
];

export const EDUCATION = {
  period: '2019 – 2023',
  degree: 'B.E. Computer Science and Engineering',
  institution: 'Sri Subramanya College of Engineering and Technology',
};

export const ENGINEERING_DEEP_DIVES: EngineeringDeepDive[] = [
  {
    id: 'mmkv-migration',
    category: 'Mobile Storage',
    title: 'Migrating from AsyncStorage to MMKV',
    accent: 'cyan',
    summary:
      'Replaced asynchronous JSON bridge reads in AsyncStorage with synchronous JSI memory-mapped reads in MMKV, removing cold-launch auth hydration flicker on React Native CLI apps.',
    highlights: [
      'Eliminated async bridge serialization on startup token hydration',
      'Synchronous read/write API for auth state and user preferences',
    ],
  },
  {
    id: 'socket-backoff',
    category: 'Real-Time Networking',
    title: 'Socket.IO Reconnection with Exponential Backoff',
    accent: 'violet',
    summary:
      'Implemented exponential backoff with jitter (1s to 16s cap) and an offline mutation buffer in OLLO Ride so dropped mobile connections recover cleanly without duplicate or lost trip updates.',
    highlights: [
      'Jittered retry backoff prevents thundering-herd reconnect storms',
      'Replays unacknowledged state updates immediately after handshake',
    ],
    backoffSteps: [
      { attempt: 1, delay: '1.0s', jitter: '±150ms' },
      { attempt: 2, delay: '2.0s', jitter: '±300ms' },
      { attempt: 3, delay: '4.0s', jitter: '±500ms' },
      { attempt: 4, delay: '8.0s', jitter: '±800ms' },
      { attempt: 5, delay: '16.0s cap', jitter: '±1.2s' },
    ],
  },
  {
    id: 'schema-forms',
    category: 'Admin Architecture',
    title: 'Schema-Driven RBAC Admin Form Engine',
    accent: 'cyan',
    summary:
      'Created a declarative JSON-schema renderer powering enterprise admin panels (including vendor onboarding and accounts workflows), handling conditional field visibility, regex validation, and role permissions consistently.',
    highlights: [
      'Declarative field definitions with role-based visibility rules',
      'Shared validation layer across procurement & finance modules',
    ],
    schemaExample: `{
  "field": "gstNumber",
  "type": "text",
  "visibleWhen": { "vendorType": "registered" },
  "validation": { "pattern": "^[0-9]{2}[A-Z]{5}..." }
}`,
  },
];

/**
 * Unverified benchmark claims are isolated here with verified: false
 * so they remain hidden from rendered UI unless explicitly verified and flipped to true.
 */
export const BENCHMARK_CLAIMS: VerificationClaim[] = [
  {
    id: 'mmkv-80-pct',
    text: 'MMKV storage speedup: 80% faster (250ms to under 50ms)',
    verified: false,
  },
  {
    id: 'ollo-150ms',
    text: 'OLLO Ride latency: sub-150ms telemetry',
    verified: false,
  },
  {
    id: 'knf-subsecond',
    text: 'KNF WAS@SG: sub-second FCM alerts',
    verified: false,
  },
  {
    id: 'schema-40-pct',
    text: 'Schema-driven admin engine: 40% faster panel delivery',
    verified: false,
  },
  {
    id: 'bug-turnaround',
    text: 'Zero-regression bug turnaround in 1-2 days',
    verified: false,
  },
];
