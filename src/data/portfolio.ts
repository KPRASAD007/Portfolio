/**
 * ============================================================================
 * KRISHNAPRASAD T — PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit this file to update any text, project, certification, or link.
 */

export type ProjectCategory = 'All' | 'SOC & SIEM' | 'Pentest & VAPT' | 'Automation';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  impact: string;
  tags: string[];
  githubUrl: string;
  spotlight?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  platform: string;
  summary: string;
  highlights: string[];
  tags: string[];
  url: string;
  featured?: boolean;
}

export interface QualificationItem {
  name: string;
  status: 'Completed' | 'In Progress';
}

export interface SkillGroup {
  id: string;
  label: string;
  tagline: string;
  tools: { name: string; focus: string }[];
}

export interface LabPlatform {
  name: string;
  focus: string;
  status: string;
  url: string;
}

export const portfolioData = {
  identity: {
    fullName: 'Krishnaprasad T',
    monogram: 'KT',
    handle: '@KPRASAD007',
    availability: 'OPEN TO FULL-TIME ROLES',
    location: 'India',
    email: 'krishnaprasadt2801@gmail.com',
    roles: [
      'Cybersecurity Analyst',
      'SOC Analyst',
      'Security Researcher',
      'VAPT Specialist',
    ],
    headline:
      'Securing enterprise infrastructure through proactive threat detection, vulnerability assessment, and security research.',
    summary:
      'Cybersecurity professional specializing in SOC operations, SIEM detection engineering, and Vulnerability Assessment & Penetration Testing (VAPT) to identify risks early and strengthen defensive posture.',
    githubUrl: 'https://github.com/KPRASAD007',
    linkedinUrl: 'https://www.linkedin.com/in/krishnaprasad-t-6b627a255/',
    mediumUrl: 'https://medium.com/@krishnaprasadt2801',
    resumeUrl: '#contact', // Replace with "/resume.pdf" once added to public/
  },

  metrics: [
    { value: '4', label: 'GitHub Projects' },
    { value: '18', label: 'Security Tools' },
    { value: '4', label: 'Lab Platforms' },
    { value: '6', label: 'Skill Domains' },
  ],

  pillars: [
    {
      id: 'recon',
      number: '01',
      title: 'Attack-Surface Discovery',
      summary:
        'Mapping external assets, open services, endpoints, and potential entry points before adversaries do.',
      points: [
        'Nmap & Gobuster enumeration',
        'OSINT & passive footprinting',
        'Architecture & trust-boundary review',
      ],
    },
    {
      id: 'detect',
      number: '02',
      title: 'SIEM Detection & Triage',
      summary:
        'Correlating endpoint and network telemetry into high-signal alerts mapped to MITRE ATT&CK tactics.',
      points: [
        'Splunk log correlation & alerts',
        'Wireshark packet investigation',
        'False-positive reduction & triage',
      ],
    },
    {
      id: 'validate',
      number: '03',
      title: 'Vulnerability Validation',
      summary:
        'Verifying web, API, and runtime flaws through methodical VAPT testing and controlled proof-of-concept labs.',
      points: [
        'Burp Suite, ZAP & SQLmap audits',
        'OWASP Top 10 & CVE verification',
        'Controlled isolated lab testing',
      ],
    },
    {
      id: 'harden',
      number: '04',
      title: 'Remediation & Hardening',
      summary:
        'Translating technical findings into clear CVSS-prioritized reports, automated playbooks, and lasting defenses.',
      points: [
        'Executive & developer reporting',
        'Python, Bash & SOAR automation',
        'Least-privilege system hardening',
      ],
    },
  ],

  softSkills: [
    'Problem Solving',
    'Adaptability',
    'Communication',
    'Documentation & Reporting',
    'Analytical Thinking',
    'Rapid Skill Acquisition',
  ],

  skillGroups: [
    {
      id: 'soc-monitoring',
      label: 'Security Operations & Monitoring',
      tagline: 'SIEM log analytics, alert triage, and packet inspection.',
      tools: [
        { name: 'Splunk', focus: 'Log Analytics & SPL' },
        { name: 'Wireshark', focus: 'Packet Forensics' },
      ],
    },
    {
      id: 'network-recon',
      label: 'Network Recon & Enumeration',
      tagline: 'Port scanning, service discovery, and directory enumeration.',
      tools: [
        { name: 'Nmap', focus: 'Port & Service Recon' },
        { name: 'Gobuster', focus: 'Directory & DNS Enum' },
      ],
    },
    {
      id: 'web-vapt',
      label: 'Web & Vulnerability Assessment',
      tagline: 'Manual and automated web application & injection testing.',
      tools: [
        { name: 'Burp Suite', focus: 'Web & API Proxy' },
        { name: 'OWASP ZAP', focus: 'Automated DAST' },
        { name: 'SQLmap', focus: 'SQL Injection Testing' },
      ],
    },
    {
      id: 'offensive',
      label: 'Offensive & Exploitation',
      tagline: 'Exploitation frameworks, credential auditing, and payload analysis.',
      tools: [
        { name: 'Metasploit', focus: 'Exploitation Framework' },
        { name: 'Hydra', focus: 'Auth & Brute-Force' },
        { name: 'CyberChef', focus: 'Encoding & Decoding' },
        { name: 'Exploit Database', focus: 'CVE & PoC Research' },
      ],
    },
    {
      id: 'threat-intel',
      label: 'Threat Intelligence & OSINT',
      tagline: 'Adversary TTP mapping, KEV tracking, and external footprinting.',
      tools: [
        { name: 'MITRE ATT&CK', focus: 'Adversary TTP Matrix' },
        { name: 'CISA KEV', focus: 'Exploited CVE Catalog' },
        { name: 'OSINT Methodology', focus: 'Open-Source Intel' },
      ],
    },
    {
      id: 'automation-ai',
      label: 'Automation, Scripting & AI',
      tagline: 'Security orchestration, scripting, and AI-assisted workflows.',
      tools: [
        { name: 'Python', focus: 'Security Scripting' },
        { name: 'Bash', focus: 'Linux Automation' },
        { name: 'SOAR', focus: 'Response Orchestration' },
        { name: 'Claude', focus: 'AI-Assisted Analysis' },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'proj-vanguard-siem',
      index: '01',
      title: 'Vanguard AI — CyberDetect SIEM Platform',
      category: 'SOC & SIEM',
      summary:
        'Full-stack SOC & SIEM platform with real-time WebSocket endpoint agents, honeypot deception ops, MITRE ATT&CK mapping, and an L3 AI investigation copilot.',
      description:
        'Built a full-stack SIEM simulation and threat detection engine using FastAPI, React, WebSockets, and MongoDB. Features persistent Windows remote telemetry agents with HTTP 410 kill-switch control, stateful Event ID 4625 brute-force detection (T1110.001), decoy login honeypots, live IP geolocation enrichment, and an integrated L3 AI Oracle assistant for SOAR triage.',
      impact:
        'Sub-second remote endpoint telemetry with live attack simulation, deception traps, and automated MITRE ATT&CK alerting.',
      tags: ['FastAPI', 'React', 'WebSockets', 'MongoDB', 'MITRE ATT&CK', 'SOAR'],
      githubUrl: 'https://github.com/KPRASAD007/SIEM-Based-Intrusion-Detection-',
      spotlight: true,
    },
    {
      id: 'proj-web-vapt',
      index: '02',
      title: 'Web Vulnerability Scanner (VAPT Platform)',
      category: 'Pentest & VAPT',
      summary:
        'Automated Flask + React vulnerability assessment platform mapping TLS, CORS, cookies, headers, and exposed files to OWASP Top 10 (2021), CWE, and A–F grades.',
      description:
        'Engineered an asynchronous web vulnerability scanner with a Flask API, FIFO background worker, SQLite audit trail, and React dashboard. Audits TLS protocols, cookie security flags, active CORS probes, sensitive file exposures (/.env, /.git), and outdated JS libraries — secured with DNS-resolving SSRF protection and printable HTML/PDF reports.',
      impact:
        'Translates technical VAPT checks into plain-English OWASP/CWE/CVSS reports with built-in SSRF defenses.',
      tags: ['Python', 'Flask', 'React', 'OWASP Top 10', 'SQLite', 'VAPT'],
      githubUrl: 'https://github.com/KPRASAD007/web-vulnerability-scanner',
    },
    {
      id: 'proj-php2shell',
      index: '03',
      title: 'PHP2Shell — Vulnerability Research Lab',
      category: 'Pentest & VAPT',
      summary:
        'Isolated cybersecurity research lab investigating PHP memory-management internals, OOM/UAF corruption concepts, and defensive mitigations.',
      description:
        'Structured vulnerability research repository examining PHP2Shell mechanisms, Out-of-Memory (OOM) and Use-After-Free (UAF) memory corruption risks in PHP runtimes, documented lab architecture, experimental observations, and defensive hardening recommendations.',
      impact:
        'Provides reproducible, localhost-isolated vulnerability analysis and practical patching guidance.',
      tags: ['PHP Internals', 'Memory Corruption', 'UAF / OOM', 'Security Research'],
      githubUrl: 'https://github.com/KPRASAD007/php2shell-lab-research',
    },
    {
      id: 'proj-fraud-shield',
      index: '04',
      title: 'Fraud Shield',
      category: 'Automation',
      summary:
        'Modern React + Vite web application designed around anti-fraud protection, threat awareness, and user-facing security workflows.',
      description:
        'Developed a responsive JavaScript & React frontend platform focused on helping users identify, analyze, and guard against digital fraud patterns through an intuitive, accessible interface.',
      impact:
        'Delivers fast, accessible anti-fraud security workflows in a clean React + Vite web experience.',
      tags: ['JavaScript', 'React', 'Vite', 'Anti-Fraud', 'Web Security'],
      githubUrl: 'https://github.com/KPRASAD007/FRAUD_SHIELD',
    },
  ] as ProjectItem[],

  blogPosts: [
    {
      id: 'blog-php2shell',
      title:
        'PHP2Shell: Understanding Two Critical PHP Vulnerabilities and Their Security Impact',
      date: 'Nov 10, 2026',
      readTime: '8 min read',
      platform: 'Medium',
      summary:
        'An in-depth technical breakdown of CVE-2026-109618 (Out-of-Memory corruption RCE) and CVE-2026-109619 (stale global state / Use-After-Free RCE) in the PHP runtime — both rated CVSS v4.0 9.2 — along with controlled Docker lab observations and runtime defense strategies.',
      highlights: [
        'Analyzes CVE-2026-109618 (OOM corruption) & CVE-2026-109619 (UAF)',
        'Demonstrates why runtime security matters beyond application-layer checks',
        'Documents least-privilege hardening, monitoring, and patching guidance',
      ],
      tags: ['Vulnerability Research', 'CVE-2026-109618', 'CVE-2026-109619', 'CVSS 9.2', 'PHP'],
      url: 'https://medium.com/@krishnaprasadt2801/php2shell-understanding-two-critical-php-vulnerabilities-and-their-security-impact-59f75a58d143',
      featured: true,
    },
  ] as BlogPost[],

  qualifications: [
    {
      name: 'ADCD — Advanced Diploma in Cyber Defense',
      status: 'In Progress',
    },
    {
      name: 'CEH — Certified Ethical Hacker',
      status: 'In Progress',
    },
  ] as QualificationItem[],

  labs: [
    {
      name: 'TryHackMe',
      focus: 'SOC Level 1 & Offensive Paths',
      status: 'Active',
      url: 'https://tryhackme.com',
    },
    {
      name: 'Hack The Box',
      focus: 'Machines & Active Directory',
      status: 'Active',
      url: 'https://www.hackthebox.com',
    },
    {
      name: 'PortSwigger Academy',
      focus: 'Web & API Vulnerability Labs',
      status: 'Active',
      url: 'https://portswigger.net/web-security',
    },
    {
      name: 'Blue Team Labs Online',
      focus: 'DFIR & SOC Investigations',
      status: 'Active',
      url: 'https://blueteamlabs.online',
    },
  ] as LabPlatform[],
};
