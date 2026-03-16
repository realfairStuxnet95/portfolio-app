export const projects = [
  {
    key: 'iwacuLMS',
    title: 'IwacuLMS — Loan Management System',
    shortTitle: 'IwacuLMS — Loan Management',
    badge: 'FinTech',
    emoji: '🏦',
    shortDesc: 'Loan processing, repayment tracking & financial reporting. 10,000+ users, 1B+ RWF processed.',
    description:
      'A comprehensive Loan Management System built for IwacuFinance, covering the full loan lifecycle: application intake, credit assessment, disbursement, repayment tracking, and automated financial reporting. Designed for high availability and real-time financial operations at scale.',
    stats: [
      { label: 'Active Users', value: '10,000+' },
      { label: 'RWF Processed', value: '1B+' },
      { label: 'Uptime', value: '99.9%' },
    ],
    tags: ['Laravel', 'Vue.js', 'MySQL', 'REST API', 'Docker'],
    links: [],
  },
  {
    key: 'guarantee',
    title: 'IwacuFinance Guarantee Platform',
    shortTitle: 'IwacuFinance Guarantee Platform',
    badge: 'Enterprise',
    emoji: '📜',
    shortDesc:
      'Bid Securities, Performance Guarantees, Advance Payment Guarantees & Credit Lines for tender participation.',
    description:
      "Enterprise-grade financial guarantee platform enabling businesses to issue Bid Securities, Performance Guarantees, Advance Payment Guarantees, and Credit Lines for government tender participation. Integrated with Rwanda's procurement ecosystem with document generation, approval workflows, and real-time tracking.",
    stats: [
      { label: 'Guarantee Types', value: '4' },
      { label: 'Platform', value: 'Enterprise' },
    ],
    tags: ['Laravel', 'PostgreSQL', 'REST API', 'Vue.js', 'PDF Generation'],
    links: [{ label: 'View Live Platform', url: 'https://guarantee.iwacufinance.com/', icon: '🔗' }],
  },
  {
    key: 'rnp',
    title: 'Queue Management System — Rwanda National Police',
    shortTitle: 'Queue System — Rwanda National Police',
    badge: 'Government',
    emoji: '👮',
    shortDesc: 'Queue management to streamline flow & reduce wait times. 500+ daily customers.',
    description:
      'High-throughput queue management system deployed at Rwanda National Police service centers. Eliminated paper-based ticketing, dramatically reduced wait times, and provided real-time supervisor dashboards for monitoring service efficiency and officer performance across locations.',
    stats: [
      { label: 'Daily Customers', value: '500+' },
      { label: 'Client', value: 'RNP' },
      { label: 'Type', value: 'Government' },
    ],
    tags: ['Node.js', 'React', 'PostgreSQL', 'WebSockets', 'Docker'],
    links: [],
  },
  {
    key: 'rbc',
    title: 'RBC Biometric Validation System',
    shortTitle: 'RBC Biometric Validation System',
    badge: 'Government',
    emoji: '🧬',
    shortDesc: "Fingerprint authentication for RBC's survey platform ensuring secure case study data integrity.",
    description:
      "Secure biometric validation system for Rwanda Biomedical Center's nationwide survey platform. Uses fingerprint authentication to verify respondent identity, prevent duplicate submissions, and maintain high-integrity case study data across distributed field operations.",
    stats: [
      { label: 'Client', value: 'RBC' },
      { label: 'Auth Method', value: 'Biometric' },
      { label: 'Type', value: 'Gov. Enterprise' },
    ],
    tags: ['C#', '.NET Core', 'Biometric SDK', 'SQL Server', 'WPF'],
    links: [],
  },
  {
    key: 'aprfc',
    title: 'APR FC Mobile Application',
    shortTitle: 'APR FC Mobile Application',
    badge: 'Mobile App',
    emoji: '⚽',
    shortDesc: "Fan engagement & membership app for APR Football Club. 50,000+ users with premium digital services.",
    description:
      "Official fan engagement and membership app for APR Football Club — Rwanda's most successful football team. Features digital membership cards, match tickets, live scores, club news, exclusive premium content, and a merchandise store for fans across Rwanda and the diaspora.",
    stats: [
      { label: 'Total Users', value: '50,000+' },
      { label: 'Platforms', value: 'iOS & Android' },
      { label: 'Club', value: 'APR FC' },
    ],
    tags: ['Flutter', 'Firebase', 'Node.js', 'REST API', 'Push Notifications'],
    links: [{ label: 'View on App Store', url: 'https://apps.apple.com/rw/app/apr-fc/id6479294196', icon: '🍎' }],
  },
  {
    key: 'uplus',
    title: 'Uplus Crowdfunding & Savings Platform',
    shortTitle: 'Uplus Crowdfunding & Savings',
    badge: 'FinTech',
    emoji: '💰',
    shortDesc: 'Group savings, crowdfunding & collective investments platform. Raised 100M+ RWF in one year.',
    description:
      'Mobile-first fintech platform for group savings, crowdfunding, and collective investments popular among Rwandan communities and SACCOs. Enables groups to pool money, track contributions in real-time, set savings goals, and crowdfund for community projects with secure mobile money integrations.',
    stats: [
      { label: 'RWF Raised', value: '100M+' },
      { label: 'Timeframe', value: '1 Year' },
      { label: 'Platform', value: 'Mobile + Web' },
    ],
    tags: ['Node.js', 'Vue.js', 'MongoDB', 'Mobile Money API', 'Firebase'],
    links: [{ label: 'Visit Website', url: 'https://www.uplus.rw/', icon: '🌐' }],
  },
]
