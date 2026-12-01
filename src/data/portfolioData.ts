export interface MetricHighlight {
  id: string;
  icon: string;
  label: string;
  value: string;
  unit?: string;
  subtitle: string;
  accent: 'primary' | 'secondary' | 'primary-container' | 'tertiary';
}

export interface SkillCluster {
  id: string;
  title: string;
  icon: string;
  accent: 'secondary' | 'primary' | 'tertiary' | 'neutral';
  skills: {
    name: string;
    highlight?: 'primary' | 'secondary' | 'tertiary';
  }[];
}

export interface MobileProject {
  id: string;
  name: string;
  category: string;
  filterGroup: 'live' | 'enterprise';
  stackLine: string;
  icon: string;
  accent: 'primary' | 'secondary' | 'tertiary' | 'neutral';
  summary: string;
  highlights: string[];
  architectureNotes: string[];
  statusLabel: string;
  companyLabel: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
}

export interface MaintenanceApp {
  id: string;
  name: string;
  role: string;
  platforms: string;
  accent: 'primary' | 'secondary';
  summary: string;
  appStoreUrl: string;
  playStoreUrl: string;
}

export interface AdminPanel {
  id: string;
  name: string;
  domain: string;
  icon: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  summary: string;
  stack: string[];
  capabilities: string[];
  isCompact?: boolean;
}

export interface DeepDive {
  id: string;
  category: string;
  metricBadge: string;
  title: string;
  summary: string;
  accent: 'secondary' | 'primary' | 'tertiary';
  comparison?: {
    beforeLabel: string;
    beforeValue: string;
    afterLabel: string;
    afterValue: string;
  };
  backoffSteps?: {
    attempt: number;
    delay: string;
    jitter: string;
  }[];
  schemaExample?: string;
}

export interface ExperienceRole {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  accent: 'primary' | 'secondary';
  bullets: string[];
}

export const PROFILE = {
  name: 'Sambathkumar S',
  title: 'React Native & React.js Developer',
  availabilityShort: 'Available immediately',
  availabilityBanner: 'Open to Opportunities · Immediately Available',
  location: 'Chennai, India',
  relocation: 'Open to Relocation',
  experienceYears: '2.5+ YRS',
  headline: 'Building Production-Ready Mobile & Web Experiences.',
  bio: 'I craft fast, resilient mobile apps and scalable React.js web interfaces. Turning complex business logic into fluid real-time digital products with zero UI clutter.',
  avatarSmallUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBgdoro3I3Yo1kNM3nqVS_dwntnSlTvk7MtHrlpomWez1ediJArYh_M5QV-YoW86k_GF8bWr1pgAS86E6zQAWJmTrhxC_fW1Diu5pf6ctPjtlcb23RA8IbcAA-BHOpb0sg1RO9-jFQMVAnDPahXPapND3yIKc4Nn1KrZP48tO54rRKpWEz5Ge_T69z2MLFG-odjxvSePhyey-KPrqueJoMFEt8TYn_G12ixEWkQdS2z0GHw4zae1ywi0n8',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBq0LIky8oh0H5YoczssIrhbZLbn_mLzg-PKlvtwR1KMrf8Qo_3JhfCWzG7mVltvZB861RLNbS7Jatc8LSLrbcd2Dz7XCBcFnDVIKVVNgp_ZnE1ooYWZzpOA3bLflnDvc6GtDvsIFnSPhbu5WZtS9CW0DTRPVOGZBqSgyrpfH-yOvoQRUurs7n4eRCANgg8wdVG5YXxs44bEWER6fspfJ3GfDzz_PG1E-nA9bDISOfq4DZuQNmkdIYyJA',
  email: 'sambath14kumar@gmail.com',
  phoneDisplay: '+91 96982 66609',
  phoneHref: 'tel:+919698266609',
  whatsappNumber: '919698266609',
  whatsappUrl: 'https://wa.me/919698266609',
  linkedinLabel: 'linkedin.com/in/sambathkumar14',
  linkedinUrl: 'https://linkedin.com/in/sambathkumar14',
};

export const METRIC_HIGHLIGHTS: MetricHighlight[] = [
  {
    id: 'experience',
    icon: 'schedule',
    label: 'Experience',
    value: '2.5+',
    unit: 'Yrs',
    subtitle: 'Production Mobile & Web',
    accent: 'primary',
  },
  {
    id: 'stores',
    icon: 'install_mobile',
    label: 'Stores',
    value: '4 Apps',
    subtitle: 'Play Store & App Store',
    accent: 'secondary',
  },
  {
    id: 'enterprise',
    icon: 'admin_panel_settings',
    label: 'Enterprise',
    value: '7 Panels',
    subtitle: 'React.js Dashboards with RBAC',
    accent: 'primary-container',
  },
  {
    id: 'speedup',
    icon: 'bolt',
    label: 'Speedup',
    value: '80%',
    subtitle: 'MMKV Storage (250ms → <50ms)',
    accent: 'tertiary',
  },
];

export const ENGINEERING_NARRATIVE = {
  kicker: 'Engineering Narrative',
  headline: 'More Than Just Writing Code.',
  body: 'I believe modern mobile development requires both native-level mechanical empathy and product agility. My daily work bridges high-level React abstractions with bare-metal platform performance: optimizing memory footprints, eliminating bridge bottlenecks, orchestrating resilient WebSockets, and ensuring smooth 60fps gesture interactions on real-world Android and iOS hardware.',
  guarantees: [
    'Zero-regression bug turnaround in 1-2 days',
    'Cross-platform UI parity across iOS & Android',
  ],
};

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: 'mobile-frontend',
    title: 'Mobile & Core Frontend',
    icon: 'phone_iphone',
    accent: 'secondary',
    skills: [
      { name: 'React Native CLI' },
      { name: 'React.js', highlight: 'primary' },
      { name: 'JavaScript (ES6+)' },
      { name: 'TypeScript' },
      { name: 'Vite' },
      { name: 'React Router' },
      { name: 'HTML5 & CSS3' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'native-performance',
    title: 'Mobile Native & Performance',
    icon: 'speed',
    accent: 'primary',
    skills: [
      { name: 'MMKV Storage', highlight: 'secondary' },
      { name: 'FlatList Optimization' },
      { name: 'Android Studio' },
      { name: 'Xcode' },
      { name: 'Gradle Build Pipelines' },
      { name: 'AsyncStorage' },
    ],
  },
  {
    id: 'state-realtime',
    title: 'State, APIs & Real-Time',
    icon: 'sync_alt',
    accent: 'tertiary',
    skills: [
      { name: 'Redux Toolkit' },
      { name: 'Context API' },
      { name: 'Zustand' },
      { name: 'WebSockets / Socket.IO', highlight: 'tertiary' },
      { name: 'RESTful APIs & Axios' },
      { name: 'JWT Auth Tokens' },
    ],
  },
  {
    id: 'sdks-cloud',
    title: 'SDKs, Cloud & Patterns',
    icon: 'cloud',
    accent: 'neutral',
    skills: [
      { name: 'Firebase Auth' },
      { name: 'Firestore & FCM' },
      { name: 'Razorpay Payment Gateway' },
      { name: 'Google Maps API' },
      { name: 'Meta SDK' },
      { name: 'ZEGOCLOUD' },
      { name: 'RBAC Routing', highlight: 'secondary' },
      { name: 'Schema-Driven Forms', highlight: 'primary' },
      { name: 'Claude Code Workflows', highlight: 'tertiary' },
    ],
  },
];

export const FEATURED_MOBILE_PROJECTS: MobileProject[] = [
  {
    id: 'ziro',
    name: 'ZIRO',
    category: 'Hotel Booking & Subscriptions',
    filterGroup: 'enterprise',
    stackLine: 'React Native (Android & iOS) · React.js Admin Panel',
    icon: 'hotel',
    accent: 'primary',
    summary:
      'Comprehensive hospitality ecosystem featuring dedicated Guest, Hotel Owner, and Super Admin flows. Integrated Razorpay recurring subscriptions, Google Maps geocoding for proximity discovery, and real-time reservation notifications via Firebase.',
    highlights: ['Dual Mobile Apps', 'Razorpay Recurring', 'Google Maps API', 'RBAC Admin Panel'],
    architectureNotes: [
      'Separate Guest and Hotel Partner React Native bundles sharing core design primitives and API client hooks.',
      'Razorpay webhook-verified subscription lifecycle with grace-period entitlement handling.',
      'Google Maps proximity queries paired with Firebase Cloud Messaging reservation alerts.',
    ],
    statusLabel: 'Production Status: Active',
    companyLabel: 'Ninos IT Solutions',
  },
  {
    id: 'vow-stays',
    name: 'VOW Stays',
    category: 'Live on Stores',
    filterGroup: 'live',
    stackLine: 'React Native (Android & iOS) · Web Admin Dashboard',
    icon: 'apartment',
    accent: 'secondary',
    summary:
      'Flexible boutique hotel stay booking engine featuring hourly time-slot and full-day booking matrices, dynamic pricing algorithms, Google Maps precise geonavigation, and Meta SDK conversion measurement for user acquisition funnels.',
    highlights: ['Time-slot Matrix', 'Dynamic Pricing', 'Meta SDK', 'Geolocation'],
    architectureNotes: [
      'Custom hourly and overnight availability grid with conflict-free slot locking during checkout.',
      'Dynamic pricing engine adapting to occupancy windows, duration slabs, and promotional rules.',
      'Meta SDK event attribution wired across booking funnel milestones for ad ROAS tracking.',
    ],
    statusLabel: 'Live on App Store & Play Store',
    companyLabel: 'Production Release',
    appStoreUrl: 'https://apps.apple.com/us/app/vow-stays/id6758769590',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.vow_user',
  },
  {
    id: 'ollo-ride',
    name: 'OLLO Ride',
    category: 'Real-Time Transit',
    filterGroup: 'enterprise',
    stackLine: 'React Native (Cross-Platform) · Socket.IO Engine',
    icon: 'local_taxi',
    accent: 'tertiary',
    summary:
      'Ride-hailing platform built with low-latency WebSockets. Engineered custom exponential-backoff socket reconnection handling tunnel dropouts and packet drops. Features real-time driver tracking, routing ETA calculations, and back-office fleet dispatch panel.',
    highlights: ['WebSockets / Socket.IO', 'Exponential Backoff', 'Live Route Polyline', 'Fare Calculator'],
    architectureNotes: [
      'Deterministic exponential backoff reconnection (1s → 2s → 4s → 8s → 16s cap + jitter) with offline queue replay.',
      'Smooth driver marker interpolation and live route polyline updates via Google Directions API.',
      'Automated fare estimation factoring distance slabs, waiting timers, and surge multipliers.',
    ],
    statusLabel: 'Latency: Sub-150ms Telemetry',
    companyLabel: 'Client Deployment',
  },
  {
    id: 'knf-was-sg',
    name: 'KNF WAS@SG',
    category: 'IoT Emergency Alert',
    filterGroup: 'live',
    stackLine: 'Singapore Weather Siren & IoT Management',
    icon: 'warning',
    accent: 'secondary',
    summary:
      'Companion mobile IoT control application for early warning weather alert towers in Singapore. Powers companion hardware configuration via REST endpoints, strobe/siren test triggers, and sub-second push warning alerts via optimized Firebase Cloud Messaging (FCM).',
    highlights: ['IoT Companion Setup', 'Hardware Diagnostic', 'Firebase FCM High-Priority', 'React.js Telemetry Panel'],
    architectureNotes: [
      'High-priority FCM notification channels bypassing background throttling for emergency siren triggers.',
      'Field technician provisioning workflow for pairing weather alert towers and validating strobe/audio telemetry.',
      'Synchronized React.js telemetry dashboard tracking tower uptime and diagnostic logs.',
    ],
    statusLabel: 'Live on App Store & Play Store',
    companyLabel: 'Singapore Deployment',
    appStoreUrl: 'https://apps.apple.com/in/app/knf-was-sg/id6742532381',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.simlian',
  },
  {
    id: 'abs-courier',
    name: 'ABS Courier',
    category: 'Internal Enterprise',
    filterGroup: 'enterprise',
    stackLine: 'Cross-Platform Field Logistics App',
    icon: 'local_shipping',
    accent: 'neutral',
    summary:
      'Internal operations app powering global courier staff workflows. Includes barcode-driven import/export manifests, real-time volumetric weight recalculation, courier rider task assignment, and delivery proof capture with offline sync resilience.',
    highlights: ['Import / Export Workflows', 'Dimensional Pricing', 'Proof-of-Delivery'],
    architectureNotes: [
      'Camera barcode batch scanning for rapid import/export manifest verification.',
      'Automated dimensional weight vs actual weight calculation for international air-freight tariffs.',
      'Offline-resilient proof-of-delivery photo and signature queue syncing when connectivity returns.',
    ],
    statusLabel: 'Internal Enterprise App · Not Publicly Released',
    companyLabel: 'Ninos IT',
  },
];

export const MAINTENANCE_APPS: MaintenanceApp[] = [
  {
    id: 'kadugudabba-user',
    name: 'Kadugudabba User',
    role: 'Role: iOS Maintenance, Bug Resolution & Store Deployment',
    platforms: 'iOS & Android',
    accent: 'primary',
    summary:
      'Stabilized iOS build pipelines, fixed view clipping glitches across modern iPhone Dynamic Island viewports, resolved native navigation state desynchronization, and managed end-to-end TestFlight distribution through App Store deployment.',
    appStoreUrl: 'https://apps.apple.com/in/app/kadugudabba/id6765883286',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ninos.kadugudabbaUser',
  },
  {
    id: 'kadugudabba-elite',
    name: 'Kadugudabba Elite',
    role: 'Role: iOS Bug Diagnostics & App Store Submission',
    platforms: 'iOS & Android',
    accent: 'secondary',
    summary:
      'Addressed crash traces stemming from background push handlers on iOS 17+, optimized asset caching, and guided the submission process through strict Apple Guideline compliances.',
    appStoreUrl: 'https://apps.apple.com/in/app/kadugudabba-elite/id6766497192',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ninos.kadugudabbaelite',
  },
];

export const ADMIN_PANELS: AdminPanel[] = [
  {
    id: 'trespassing-control',
    name: 'Jayachandran Trespassing Control',
    domain: 'IoT Security',
    icon: 'videocam',
    accent: 'secondary',
    summary:
      'Security dispatch panel reviewing live surveillance feeds, automated vehicle perimeter violations, restricted area authorizations, and real-time guard alerting.',
    stack: ['React.js', 'Redux Toolkit', 'Camera Telemetry'],
    capabilities: [
      'Live perimeter camera status grid with instant violation triage.',
      'Vehicle plate allowlist / restricted zone authorization workflows.',
      'Real-time dispatch alerting to on-site security guards.',
    ],
  },
  {
    id: 'vendor-portal',
    name: 'Jayachandran Vendor Portal',
    domain: 'Accounts & RBAC',
    icon: 'storefront',
    accent: 'primary',
    summary:
      'Multi-tier supplier ecosystem managing purchase orders, invoice dispute resolution, automated ledger reconciliation, and strict access gating per department role.',
    stack: ['Vite SPA', 'Schema Forms', 'Accounting Export'],
    capabilities: [
      'Strict Role-Based Access Control (RBAC) across finance, procurement, and vendor logins.',
      'Dynamic JSON-schema form workflows for onboarding and invoice dispute submissions.',
      'One-click CSV/PDF accounting ledger reconciliation exports.',
    ],
  },
  {
    id: 'abs-dispatcher',
    name: 'ABS Courier Dispatcher',
    domain: 'Fleet Ops',
    icon: 'local_shipping',
    accent: 'tertiary',
    summary:
      'Logistics command center: international route batching, dynamic barcode generation, customs status tracking, and automated PDF billing export.',
    stack: ['Real-time Sockets', 'PDF Engine', 'Staff Assignment'],
    capabilities: [
      'Live rider dispatch board with route batching and manifest assignments.',
      'Automated international customs milestone tracking and barcode generation.',
      'Instant PDF waybill and commercial invoice generation.',
    ],
  },
  {
    id: 'ziro-admin',
    name: 'ZIRO Admin',
    domain: 'Payouts & Subscriptions',
    icon: 'hotel',
    accent: 'primary',
    summary: 'Central hospitality operations console governing hotel partner onboarding, Razorpay subscription tiers, payout settlements, and guest booking audits.',
    stack: ['React.js', 'RBAC', 'Razorpay API'],
    capabilities: [
      'Hotel partner KYC verification and tier subscription status management.',
      'Automated settlement ledger and dispute handling.',
    ],
    isCompact: true,
  },
  {
    id: 'vow-admin',
    name: 'VOW Admin',
    domain: 'Inventory & Meta Pixel',
    icon: 'apartment',
    accent: 'secondary',
    summary: 'Operations dashboard for managing hourly and daily hotel room inventory matrices, dynamic rate cards, and Meta Pixel conversion telemetry.',
    stack: ['React.js', 'Dynamic Pricing', 'Meta Telemetry'],
    capabilities: [
      'Hourly slot inventory overrides and seasonal pricing rule editor.',
      'Booking funnel conversion analytics synchronized with mobile Meta SDK.',
    ],
    isCompact: true,
  },
  {
    id: 'ollo-admin',
    name: 'OLLO Admin',
    domain: 'Live Dispatch & Fares',
    icon: 'local_taxi',
    accent: 'tertiary',
    summary: 'Fleet monitoring dashboard displaying active driver telemetry on live maps, fare matrix configuration, and trip escalation resolution.',
    stack: ['React.js', 'Socket.IO', 'Google Maps'],
    capabilities: [
      'Real-time fleet map tracking active, idle, and en-route vehicles.',
      'Configurable surge zones, base fare rules, and driver commission splits.',
    ],
    isCompact: true,
  },
  {
    id: 'knf-console',
    name: 'KNF WAS Console',
    domain: 'IoT Siren Telemetry',
    icon: 'warning',
    accent: 'secondary',
    summary: 'Web telemetry console monitoring Singapore weather warning towers, battery/connectivity heartbeats, and scheduled diagnostic siren triggers.',
    stack: ['React.js', 'FCM Alerts', 'IoT Diagnostics'],
    capabilities: [
      'Real-time hardware health matrix across deployed weather siren stations.',
      'Audit trail of high-priority FCM broadcast alerts and test runs.',
    ],
    isCompact: true,
  },
];

export const ENGINEERING_DEEP_DIVES: DeepDive[] = [
  {
    id: 'mmkv-migration',
    category: 'Performance Engineering',
    metricBadge: '80% Faster Reads',
    title: 'Migrating from AsyncStorage to MMKV',
    accent: 'secondary',
    summary:
      "AsyncStorage serialized JSON over the React Native bridge asynchronously, causing startup frame drops during cold launch authentication reads (~250ms latency). By integrating Tencent's MMKV via JSI direct memory mapping, reads executed synchronously in under 50ms with zero bridge serialization cost, completely eliminating hydration blank frames.",
    comparison: {
      beforeLabel: 'AsyncStorage',
      beforeValue: '~250ms',
      afterLabel: 'MMKV (JSI)',
      afterValue: '< 50ms',
    },
  },
  {
    id: 'socket-backoff',
    category: 'Network Resilience',
    metricBadge: 'Zero Orphan Packets',
    title: 'Socket Reconnection with Exponential Backoff',
    accent: 'primary',
    summary:
      'In ride-dispatch scenarios (OLLO Ride), rapid cell tower transitions or subterranean tunnels frequently severed TCP connections. Implemented an exponential backoff reconnect policy (initial retry at 1s, doubling up to a capped 16s jitter window) combined with an offline client buffer that replays unacknowledged state updates upon handshake restoration.',
    backoffSteps: [
      { attempt: 1, delay: '1.0s', jitter: '±150ms' },
      { attempt: 2, delay: '2.0s', jitter: '±300ms' },
      { attempt: 3, delay: '4.0s', jitter: '±500ms' },
      { attempt: 4, delay: '8.0s', jitter: '±800ms' },
      { attempt: 5, delay: '16.0s (cap)', jitter: '±1.2s' },
    ],
  },
  {
    id: 'schema-forms',
    category: 'Frontend Architecture',
    metricBadge: 'Zero-UI-Code Mutations',
    title: 'Schema-Driven Admin Form Engine',
    accent: 'tertiary',
    summary:
      'Developed an extensible JSON-schema parser for enterprise admin panels. Fields, validation constraints, visibility dependencies, and dynamic API lookups render automatically without writing unique JSX components per form, accelerating panel delivery by 40%.',
    schemaExample: `{
  "field": "gstNumber",
  "type": "text",
  "visibleWhen": { "vendorType": "registered" },
  "validation": { "pattern": "^[0-9]{2}[A-Z]{5}..." }
}`,
  },
];

export const EXPERIENCE_TIMELINE: ExperienceRole[] = [
  {
    id: 'ninos',
    period: 'Oct 2024 – Nov 2026',
    role: 'Frontend Developer (React Native & React.js)',
    company: 'Ninos IT Solutions',
    location: 'Chennai, India',
    accent: 'primary',
    bullets: [
      'Architected and released 4 commercial mobile apps on Google Play Store & Apple App Store.',
      'Engineered 7 React.js administrative dashboards featuring robust Role-Based Access Control (RBAC).',
      'Spearheaded iOS build stabilization, resolving platform-specific crash loops and driving App Store approvals.',
      'Accelerated local storage latency by 80% through MMKV architecture migrations.',
    ],
  },
  {
    id: 'og-software',
    period: 'May 2024 – Oct 2024',
    role: 'Frontend Developer (React Native)',
    company: 'OG Software Solutions',
    location: 'Chennai, India',
    accent: 'secondary',
    bullets: [
      'Engineered high-performance cross-platform components for core Android and iOS products.',
      'Integrated REST APIs, secure token persistence, and localized state caching modules.',
      'Optimized FlatList heavy feeds and memory retention profiles for lower-tier mobile chipsets.',
    ],
  },
];

export const EDUCATION = {
  period: '2019 – 2023 · Graduated',
  degree: 'Bachelor of Engineering (B.E.) in Computer Science',
  institution: 'Sri Subramanya College of Engineering and Technology',
};
