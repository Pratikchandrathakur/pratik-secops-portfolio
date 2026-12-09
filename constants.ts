import { Category, Certification, Experience, SocialLink, Project, SkillGroup } from './types';

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/pratikchandrathakur/', icon: 'linkedin' },
  { platform: 'GitHub', url: 'https://github.com/Pratikchandrathakur', icon: 'github' },
  { platform: 'TryHackMe', url: 'https://tryhackme.com/p/ThreatBuster', icon: 'shield' },
  { platform: 'Hashnode', url: 'https://hashnode.com/@PratikChandra', icon: 'book' },
  { platform: 'Email', url: 'mailto:pratikchandrathakur@gmail.com', icon: 'mail' },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'exp1',
    role: 'Security Solution Lead',
    company: 'CyberAlert Nepal · Lalitpur',
    period: 'Nov 2025 - Present',
    description: [
      'Authored SOC SOPs covering threat modelling, detection hypothesis generation, rule validation and audit reporting; defined escalation paths to technical leadership.',
      'Quality-reviewed security assessment reports and prioritised remediation registers so web and infrastructure findings were evidence-based and actionable for engineering owners.',
      'Delivered security awareness briefings and clinics reaching 300+ participants on phishing defence, credential hygiene, access control and incident reporting.'
    ],
    skills: ['SOC Processes', 'Escalation SOPs', 'Detection Validation', 'Security Awareness']
  },
  {
    id: 'exp2',
    role: 'Cyber Security Analyst',
    company: 'CyberAlert Nepal · Lalitpur',
    period: 'May 2025 - Oct 2025',
    description: [
      'Monitored endpoint, firewall, Active Directory and application logs in Wazuh; wrote and tuned custom rules to cut false positives and mapped threat intelligence to MITRE ATT&CK.',
      'Ran scoped, authorised vulnerability assessments across web applications, Linux/Windows servers and Active Directory; worked with engineers on fixes and verified closure by retesting (~70% closure rate).'
    ],
    skills: ['Wazuh', 'Alert Triage', 'MITRE ATT&CK', 'VAPT', 'Retesting']
  },
  {
    id: 'exp3',
    role: 'Teacher Assistant (Cloud & Security)',
    company: 'ISMT College · Kathmandu',
    period: 'Mar 2024 - Feb 2025',
    description: [
      'Guided 40+ computing students through secure AWS/Azure deployments (IAM, network segmentation, SSH keys).',
      'Built isolated Active Directory labs with least-privilege Group Policy for hands-on teaching.'
    ],
    skills: ['AWS', 'Azure', 'IAM', 'Active Directory', 'GPO']
  }
];

export const CERTIFICATIONS: Certification[] = [
  // 2025
  { id: 'tcm-peh', name: 'Practical Ethical Hacking - The Complete Course', issuer: 'TCM Security', date: 'Dec 2025', category: Category.SECURITY, credentialId: 'cert_tx47sf14' },
  { id: 'ccep', name: 'Certified Cybersecurity Educator Professional (CCEP)', issuer: 'Red Team Leaders', date: 'Dec 2025', category: Category.SECURITY, credentialId: 'c768f714403e55be' },
  { id: 'gcp-sec-cloud', name: 'Introduction to Security Principles in Cloud Computing', issuer: 'Google Cloud Skills Boost', date: 'Dec 2025', category: Category.CLOUD, credentialId: 'GL3UVIP3KPVH' },
  { id: 'cisco-endpoints', name: 'Endpoints and Systems', issuer: 'Cisco', date: 'Jul 2025', category: Category.IT, credentialId: 'PEDO4TEEDT0D' },
  { id: 'ibm-js-essentials', name: 'JavaScript Programming Essentials', issuer: 'IBM', date: 'Jul 2025', category: Category.DEV, credentialId: 'WKLYFVZAA9AC' },
  { id: 'aws-compute', name: 'AWS Educate Getting Started with Compute', issuer: 'Amazon Web Services', date: 'Mar 2025', category: Category.CLOUD },
  { id: 'isc2-cc', name: 'Certified in Cybersecurity (CC)', issuer: 'ISC2', date: 'Feb 2025', category: Category.SECURITY, credentialId: 'Official' },
  { id: 'cisco-soc', name: 'Security Operations Center (SOC)', issuer: 'Cisco', date: 'Feb 2025', category: Category.SECURITY, credentialId: '8WRZEY9ESMGA' },
  { id: 'antisyphon-soc', name: 'SOC Core Skills w/ John Strand', issuer: 'Antisyphon Training', date: 'Feb 2025', category: Category.SECURITY },

  // 2024
  { id: 'antisyphon-active', name: 'Active Defense and Cyber Deception', issuer: 'Antisyphon Training', date: 'Dec 2024', category: Category.SECURITY },
  { id: 'thm-aoc-2024', name: 'Advent of Cyber 2024', issuer: 'TryHackMe', date: 'Dec 2024', category: Category.SECURITY, credentialId: 'THM-RRUIIU6W50' },
  { id: 'isc2-course', name: 'Official CC Course Completion', issuer: 'ISC2', date: 'Dec 2024', category: Category.SECURITY },
  { id: 'tcm-helpdesk', name: 'Practical Help Desk', issuer: 'TCM Security', date: 'Dec 2024', category: Category.IT, credentialId: 'cert_6sz02mjd' },
  { id: '365-jupyter', name: 'Introduction to Jupyter', issuer: '365 Data Science', date: 'Nov 2024', category: Category.DEV, credentialId: 'CC-4A304938EB' },
  { id: 'tcm-python', name: 'Programming 100: Fundamentals (Python)', issuer: 'TCM Security', date: 'Oct 2024', category: Category.DEV, credentialId: 'cert_950cgjbw' },
  { id: 'codedex-python', name: 'The Legend of Python', issuer: 'Codédex', date: 'Oct 2024', category: Category.DEV },
  { id: 'codedex-js', name: 'The Origins III: JavaScript', issuer: 'Codédex', date: 'Oct 2024', category: Category.DEV },
  { id: 'ibm-git', name: 'Git and GitHub Essentials', issuer: 'IBM', date: 'Sep 2024', category: Category.DEV },
  { id: 'tcm-linux', name: 'Linux 100: Fundamentals', issuer: 'TCM Security', date: 'Sep 2024', category: Category.SECURITY, credentialId: 'cert_lhh7m3f1' },
  { id: 'codedex-html', name: 'The Origins I: HTML', issuer: 'Codédex', date: 'Sep 2024', category: Category.DEV, credentialId: '114767083' },
  { id: 'codedex-css', name: 'The Origins II: CSS', issuer: 'Codédex', date: 'Sep 2024', category: Category.DEV },
  { id: 'infosec-foundations', name: 'Cybersecurity Foundations Specialization', issuer: 'Infosec', date: 'Aug 2024', category: Category.SECURITY, credentialId: 'NL949IR9QDEZ' },
  { id: 'ibm-intro-web', name: 'Introduction to HTML, CSS, & JavaScript', issuer: 'IBM', date: 'Aug 2024', category: Category.DEV, credentialId: 'PX0V6II9QWOA' },
  { id: 'ibm-se', name: 'Introduction to Software Engineering', issuer: 'IBM', date: 'Aug 2024', category: Category.DEV, credentialId: 'TW9GA3QSHA63' },
  { id: 'aws-cloud-foundations', name: 'AWS Academy Cloud Foundations', issuer: 'AWS', date: 'Jun 2024', category: Category.CLOUD },
  { id: 'antisyphon-intro', name: 'Getting Started in Security w/ BHIS', issuer: 'Antisyphon Training', date: 'Jun 2024', category: Category.SECURITY },
  { id: 'google-ads', name: 'Google Ads for Beginners', issuer: 'EDX Alumni', date: 'Jun 2024', category: Category.MARKETING, credentialId: '8GNYS6GQA3EK' },
  { id: 'google-cyber-pro', name: 'Google Cybersecurity Professional', issuer: 'Google', date: 'May 2024', category: Category.SECURITY, credentialId: 'AJZLWDP5D5EV' },

  // 2023
  { id: 'digital-ad', name: 'Digital Ad Certificate', issuer: 'Digital Ad Expert', date: 'Nov 2023', category: Category.MARKETING, credentialId: '705943430875' },
  { id: 'google-digital-mkt', name: 'Digital Marketing & E-commerce', issuer: 'Google', date: 'Nov 2023', category: Category.MARKETING, credentialId: '9KSAHGTYHWDV' },
  { id: 'comptia-a', name: 'CompTIA A+', issuer: 'LinkedIn Learning', date: 'Apr 2023', category: Category.IT },
  { id: 'cisco-intro-cyber', name: 'Introduction to Cybersecurity', issuer: 'Cisco', date: 'Apr 2023', category: Category.SECURITY },
  { id: 'isc2-candidate', name: 'ISC2 Candidate', issuer: 'ISC2', date: 'Feb 2024', category: Category.SECURITY },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { group: 'SOC Monitoring & Triage', items: ['Alert Triage', 'Severity-Based Escalation', 'Incident Investigation', 'Timeline Reconstruction', 'IOC Scoping', 'MITRE ATT&CK'] },
  { group: 'SIEM & Detection', items: ['Wazuh (custom decoders & rules)', 'Elastic / ELK', 'Splunk (SPL)', 'Microsoft Sentinel (KQL)', 'Sigma', 'Use-Case Tuning'] },
  { group: 'Telemetry & Network', items: ['Sysmon', 'Windows Event Logs', 'Linux Auditd', 'Syslog', 'Firewall & AD Logs', 'Wireshark / PCAP'] },
  { group: 'Validation & AppSec', items: ['Atomic Red Team', 'Burp Suite Pro', 'Semgrep', 'MobSF', 'Nmap', 'Metasploit', 'OpenVAS'] },
  { group: 'Automation & Cloud', items: ['Python', 'Bash', 'TypeScript / React', 'SQL', 'Docker', 'Git', 'AWS', 'Azure', 'Windows Server / AD'] },
  { group: 'Frameworks', items: ['NIST CSF', 'ISO/IEC 27001', 'CIS Controls', 'OWASP Top 10'] },
];

export const PROJECTS: Project[] = [
  {
    id: 'threat-emulation',
    title: 'Enterprise Threat Emulation & Custom SIEM Detection Pipeline',
    description: 'Emulated LSASS dumping (comsvcs.dll), malicious certutil downloads and reverse shells in a multi-VM lab, then wrote custom Wazuh XML rules on Sysmon (Event IDs 1 & 10) and Linux Auditd telemetry. Result: 100% detection of the emulated techniques with zero false positives over a 48-hour baseline.',
    techStack: ['Wazuh', 'Sysmon', 'Linux Auditd', 'ELK Stack', 'MITRE ATT&CK'],
    status: 'Completed',
    category: 'Detection Engineering',
    repoUrl: 'https://github.com/Pratikchandrathakur',
    featured: true
  },
  {
    id: 'kavach',
    title: 'Kavach: Automated Security Scanner & Release Gate',
    description: 'A reusable, Docker-based pipeline that runs SAST, dependency audits, mobile analysis and Burp Suite-driven DAST against web/PWA, Android and iOS builds before go-live. AI-assisted triage feeds a scan → triage → patch → verify → report cycle.',
    techStack: ['Docker', 'Semgrep', 'ESLint Security', 'npm audit', 'MobSF', 'Burp Suite Pro'],
    status: 'Completed',
    category: 'Security Automation',
    repoNote: 'Private repo · demo on request',
    featured: true
  },
  {
    id: 'sentinel-automator',
    title: 'Sentinel-Automator & AuditBot: AI-Assisted SOC Platform',
    description: 'An HMAC-verified webhook ingests live Wazuh JSON alerts into a tamper-evident audit trail. Role-based access for 6 SOC personas is enforced with route guards and PostgreSQL Row-Level Security.',
    techStack: ['TypeScript', 'React 19', 'TanStack Start', 'Supabase', 'PostgreSQL RLS', 'Wazuh'],
    status: 'In Development',
    category: 'SOC Automation',
    repoUrl: 'https://github.com/Pratikchandrathakur',
    featured: true
  },
  {
    id: 'ad-hardening',
    title: 'Active Directory Hardening & Defensive Telemetry Lab',
    description: 'Hardened domain controllers with Group Policy and centralised Windows event forwarding into ELK to detect Kerberoasting, AS-REP Roasting and Pass-the-Hash.',
    techStack: ['Windows Server', 'Active Directory', 'Group Policy', 'ELK Stack'],
    status: 'Completed',
    category: 'Identity Threats',
    repoUrl: 'https://github.com/Pratikchandrathakur',
    featured: true
  },
  {
    id: 'ad-master-graph',
    title: 'AD Attack Graph: Visual Guide',
    description: 'An interactive map of the Active Directory attack lifecycle (enumeration, exploitation, post-compromise) with the tools and commands at each step. Built as a reference for knowing what defenders need to detect.',
    techStack: ['React', 'TypeScript', 'Active Directory', 'Red Team TTPs'],
    status: 'Completed',
    category: 'Interactive Demo',
    demoUrl: '/ad-flowchart',
    featured: true
  },
  {
    id: 'titan',
    title: 'Project TITAN: On-Prem Security Knowledge Engine',
    description: 'An offline retrieval engine indexing ~97,000 pages across 220 security references, answered by GPU-accelerated quantised local LLMs with zero external API exposure.',
    techStack: ['Python', 'Ollama', 'Vector Indexing', 'Local LLMs'],
    status: 'Completed',
    category: 'Threat Research',
    repoNote: 'Private repo',
    featured: true
  }
];
