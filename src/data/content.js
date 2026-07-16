// ============================================================
// content.js — the single source of truth for everything on the site.
// Edit this file to change copy, projects, skills, and links.
// Components only render what's here; you rarely need to touch JSX.
// ============================================================

export const identity = {
  name: 'Carlos Gamez',
  handle: '4am', // used in the terminal prompt: 4am@4xm:~$
  host: '4xm',
  domain: '4xm.dev',
  title: 'Cybersecurity Student · Homelab Builder',
  tagline:
    'I study cybersecurity, run my own infrastructure, and learn by breaking, hardening, and rebuilding things. This site is served from a server I administer myself.',
  email: 'cagamez@captechu.edu',
  github: 'https://github.com/itsFourAM',
  linkedin: 'https://www.linkedin.com/in/carlos-gamez-44b382351/',
  resumePdf: '[Resume PDF Link]',
}

// Lines "typed" by the hero terminal on page load.
export const bootSequence = [
  { cmd: 'whoami', out: [`${identity.handle} — cybersecurity student @ Capitol Technology University`] },
  {
    cmd: 'cat ~/.profile',
    out: [
      'focus   = security, networking, linux, self-hosting',
      'builds  = homelab · local AI agents · this website',
      'status  = studying, competing, shipping',
    ],
  },
  { cmd: 'uptime', out: ['served from a self-hosted Ubuntu box behind a Cloudflare Tunnel'] },
]

export const about = {
  paragraphs: [
    "I'm a cybersecurity student at Capitol Technology University, working toward a B.S. in Cybersecurity in a CAE-CD accredited program. Most of what I know that actually sticks came from hands-on work: lab machines, cyber competitions, firewall configs at 2am, and infrastructure I run myself.",
    'Outside of coursework I build and maintain a small homelab — the Ubuntu server hosting this page included. I experiment with self-hosting, network hardening, and local AI agents, with a strong preference for local-first, low-cost setups I fully control.',
    "I'm early in my career and honest about that. What I bring is momentum: I ship real projects, I compete, and I treat every broken config as a lesson. The goal is to become a security professional who protects people, not just systems.",
  ],
  facts: [
    { label: 'school', value: 'Capitol Technology University' },
    { label: 'program', value: 'B.S. Cybersecurity (CAE-CD)' },
    { label: 'cert', value: 'CompTIA Security+ (SY0-701)' },
    { label: 'base', value: 'Maryland, USA' },
  ],
}

export const education = [
  {
    school: 'Capitol Technology University',
    credential: 'Bachelor of Science in Cybersecurity',
    detail: 'CAE-CD accredited program (NSA/DHS Center of Academic Excellence in Cyber Defense)',
    period: 'Fall 2024 – May 2028',
    points: [
      'Coursework across network security, systems administration, databases, and programming/data structures',
      'Active in cyber competitions and the campus Cyber Battle Lab',
    ],
  },
]

export const experience = [
  {
    role: 'Cyber Battle Lab — Employee, Admin & Program Support · CTF Admin',
    org: 'Capitol Technology University',
    sub: 'Laurel, MD',
    period: 'September 2025 – Present',
    points: [
      'Maintain and administer lab workstations and supporting infrastructure used for cybersecurity coursework and events',
      'Support CTFs and cyber competition preparation, including environment setup and participant support',
      'Develop technical projects and tooling that support lab operations and student programs',
    ],
  },
  {
    role: 'Vice President — Signal-9 Cybersecurity Club',
    org: 'Capitol Technology University',
    sub: 'Volunteer leadership',
    period: '[Start] – Present',
    points: [
      'Mentor peers and underclassmen, passing on hands-on security knowledge the same way it was passed down to me',
      'Help organize practice sessions, workshops, and competition teams',
      'Coordinate members for CTFs and collaborative security projects',
    ],
  },
  {
    role: 'Educator / Guest Experience Sales Associate',
    org: 'Lululemon',
    sub: 'Annapolis, MD',
    period: '[Start] – Present',
    points: [
      'Deliver guest-facing service in a fast-paced retail environment — communication practice that transfers directly to teamwork and incident response',
      'Handle product education, floor operations, and day-to-day problem solving with customers',
    ],
  },
]

export const projects = [
  {
    name: 'Self-Hosted Portfolio Website',
    featured: true, // gets the "# you are here" treatment
    tag: 'you are here',
    blurb:
      'The site you are reading — a static React frontend I designed, built, and deployed on my own infrastructure. No shared hosting, no PaaS: an Ubuntu Server VM serving files through Nginx, published safely with a Cloudflare Tunnel so nothing on my network is exposed directly.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Ubuntu Server', 'Nginx', 'Cloudflare Tunnel'],
    points: [
      'Ubuntu Server VM with firewall hardening (UFW) and SSH lockdown',
      'Nginx static file serving from a Vite production build',
      'Cloudflare Tunnel for public exposure — zero router port forwarding',
      'Custom domain (4xm.dev) with DNS managed through Cloudflare',
      'Planned migration to a dedicated physical server with no frontend changes',
    ],
  },
  {
    name: 'OpenClaw Local AI Agent',
    blurb:
      'An ongoing experiment in running a genuinely useful AI assistant with zero recurring cost: local LLMs on my own hardware, wired into real tools.',
    stack: ['Ollama', 'Local LLMs', 'SearXNG', 'Telegram Bot', 'Ubuntu'],
    points: [
      'Local model serving with Ollama on a dedicated Ubuntu machine',
      'Self-hosted SearXNG instance for private web search on current events',
      'Telegram bot integration for chat access from anywhere',
      'Goal: a low-cost / no-cost agent workflow that stays on hardware I control',
    ],
  },
  {
    name: 'Personal Web Server / Homelab',
    blurb:
      'The infrastructure layer under everything else I build — self-hosted services on Linux, administered end to end.',
    stack: ['Linux', 'Nginx', 'Cloudflare', 'DNS', 'Virtualization'],
    points: [
      'Linux server administration: users, services, updates, logs, backups',
      'DNS and custom domain setup for public-facing services',
      'Secure public exposure through Cloudflare Tunnel instead of open ports',
      'Testbed for hosting, monitoring, and hardening experiments',
    ],
  },
  {
    name: 'Cyber Competition Firewall Hardening',
    blurb:
      'Defensive firewall work under competition pressure: keep scored services alive while locking everything else down.',
    stack: ['pfSense', 'Packet Filtering', 'NAT', 'Traffic Analysis'],
    points: [
      'pfSense configuration and rule auditing during timed competition rounds',
      'Packet filtering and NAT/rules analysis to close unnecessary exposure',
      'Backup verification so a bad change never becomes a lost round',
      'Traffic visibility and reporting to catch anomalies early',
      'Scored service preservation — security changes that never break uptime',
    ],
  },
  {
    name: 'Ubuntu Server Hardening',
    blurb:
      'A repeatable baseline for taking a fresh Ubuntu install to a defensible state — developed on my own servers, applied in labs and competitions.',
    stack: ['Ubuntu', 'UFW', 'SSH', 'Fail2ban', 'Log Analysis'],
    points: [
      'UFW firewall rules with a default-deny posture',
      'SSH hardening: key-based auth, no root login, tightened configs',
      'User and privilege auditing; removal of unneeded accounts',
      'Service and open-port review to shrink the attack surface',
      'Log analysis and backup routines as standing practice',
    ],
  },
  {
    name: 'Networking Labs',
    blurb:
      'A body of Cisco Packet Tracer lab work covering the routing and switching fundamentals that everything else depends on.',
    stack: ['Cisco Packet Tracer', 'VLANs', 'OSPF', 'EIGRP', 'ACLs'],
    points: [
      'VLAN segmentation and inter-VLAN routing across multi-switch topologies',
      'NAT/PAT configuration for address translation scenarios',
      'ACLs for traffic control and basic security policy',
      'Dynamic routing with OSPF and EIGRP, plus static routing designs',
      'VPN/GRE tunneling concepts and multi-campus network design',
    ],
  },
]

export const coursework = [
  {
    area: 'Networking',
    items: ['VLAN/VTP labs', 'Static & dynamic routing', 'Multi-campus network design', 'NAT, ACLs, OSPF/EIGRP'],
  },
  {
    area: 'Cybersecurity',
    items: ['Firewall configuration', 'System hardening', 'Security tooling & analysis', 'Competition defense'],
  },
  {
    area: 'Databases',
    items: ['SQL design & queries', 'Schema normalization', 'Multi-checkpoint database projects'],
  },
  {
    area: 'Programming & Data Structures',
    items: ['C++ (OOP, linked lists, sorting)', 'Custom stack/queue with iterators', 'Client-management systems'],
  },
  {
    area: 'Systems Administration',
    items: ['Linux server management', 'Virtualization (VMware)', 'Service deployment & monitoring'],
  },
]

export const skills = [
  {
    category: 'Cybersecurity',
    items: ['Firewall hardening', 'pfSense', 'System hardening', 'CTF / competition defense', 'Log analysis', 'Fail2ban'],
  },
  {
    category: 'Networking',
    items: ['Cisco Packet Tracer', 'VLANs', 'NAT/PAT', 'ACLs', 'OSPF', 'EIGRP', 'Routing & switching'],
  },
  {
    category: 'Linux / SysAdmin',
    items: ['Linux', 'Ubuntu Server', 'UFW', 'SSH hardening', 'User auditing', 'Backups', 'VMware'],
  },
  {
    category: 'Web / Self-Hosting',
    items: ['Nginx', 'Cloudflare Tunnel', 'DNS / domains', 'Static site deployment', 'Homelab infrastructure'],
  },
  {
    category: 'Programming',
    items: ['C++', 'JavaScript', 'HTML/CSS', 'React', 'Tailwind CSS', 'Data structures'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git / GitHub', 'Docker (basics)', 'Ollama', 'Local LLMs', 'SearXNG', 'Vite'],
  },
]

export const infrastructure = {
  heading: 'How this site is served',
  intro:
    "This portfolio isn't hosted on Vercel or Netlify — it's a project in itself. The request you made to load this page traveled through infrastructure I built and administer:",
  steps: [
    { label: 'Browser', detail: `you request ${identity.domain}` },
    { label: 'Cloudflare', detail: 'DNS + TLS termination at the edge' },
    { label: 'Cloudflare Tunnel', detail: 'outbound-only connection — no ports forwarded on my network' },
    { label: 'Ubuntu Server VM', detail: 'hardened with UFW, SSH lockdown, and user auditing' },
    { label: 'Nginx', detail: 'serves the static Vite build from /var/www/4xm' },
  ],
  future:
    'Planned next step: migration to a dedicated physical Ubuntu server — same frontend, same pipeline, more metal.',
}

export const nav = [
  { label: 'about', href: '#about' },
  { label: 'experience', href: '#experience' },
  { label: 'projects', href: '#projects' },
  { label: 'coursework', href: '#coursework' },
  { label: 'skills', href: '#skills' },
  { label: 'contact', href: '#contact' },
]
