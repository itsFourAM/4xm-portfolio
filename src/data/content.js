// ─────────────────────────────────────────────────────────────────────────────
//  SINGLE SOURCE OF TRUTH
//  Edit everything about the site from this one file. Swap the [PLACEHOLDER]
//  values, tweak the copy, add/remove items in the arrays — the components read
//  straight from here, so you never have to touch the JSX to update content.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Carlos Gamez',
  handle: '4xm', // used for the terminal prompt: 4am@4xm:~$
  domain: '4xm.dev',
  role: 'Cybersecurity Student',
  // one-line roles shown under the hero name
  roles: ['Cybersecurity Student', 'Homelab Builder', 'Self-Hosting Enthusiast'],
  tagline:
    'Third-year cybersecurity student who learns by building and breaking. ' +
    'I secure Linux infrastructure, run it on my own hardware, and compete in ' +
    'CTFs and cyber-defense competitions.',
  location: '[Laurel, Maryland]',
  status: 'Available for internships & opportunities',
}

// Contact + links. Leave a value as null to hide that link entirely.
export const links = {
  email: 'cagamez@captechu.edu',
  github: 'https://github.com/itsFourAM',
  linkedin: 'https://www.linkedin.com/in/carlos-gamez-44b382351/',
  resume: '/resume.pdf', // drop your PDF at public/resume.pdf
}

// Short "quick facts" card in the About section.
export const facts = [
  { label: 'university', value: 'Capitol Technology University' },
  { label: 'program', value: 'B.S. Cybersecurity (CAE-CD)' },
  { label: 'cert', value: 'CompTIA Security+ (SY0-701)' },
  { label: 'focus', value: 'Infrastructure & network security' },
  { label: 'environment', value: 'Ubuntu · Nginx · Cloudflare Tunnel' },
]

export const about = [
  'I’m a cybersecurity student at Capitol Technology University, working toward ' +
    'a B.S. in Cybersecurity in a CAE-CD accredited program. Most of what I know ' +
    'comes from doing: standing up servers, hardening them, and figuring out how ' +
    'they break.',
  'I care about the whole stack such as network configuration, firewall hardening, ' +
    'Linux administration, and self-hosting. I run my own homelab, deploy services ' +
    'behind Cloudflare Tunnel, and experiment with local AI agents so I can build ' +
    'useful tooling without depending on paid APIs.',
  'This site is one of those projects. It isn’t hosted by a platform rather, I built the ' +
    'frontend, then deployed and served it myself from an Ubuntu server I maintain!',
]

// ── Education ────────────────────────────────────────────────────────────────
export const education = [
  {
    school: 'Capitol Technology University',
    degree: 'Bachelor of Science in Cybersecurity',
    detail: 'CAE-CD accredited program',
    period: 'Fall 2024 – May 2028',
    notes: [
      'Coursework across network security, systems administration, databases, and programming.',
      'Active in cyber-defense competitions and CTFs through the university.',
    ],
  },
]

// ── Experience ───────────────────────────────────────────────────────────────
export const experience = [
  {
    role: 'Lab Employee · Admin · CTF Admin',
    org: 'Cyber Battle Lab',
    period: 'September 2025 – Present',
    location: 'Laurel, MD',
    points: [
      'Maintain and image lab workstations, keeping the environment ready for classes and events.',
      'Build and administer Capture-the-Flag challenges and infrastructure for competitions.',
      'Support cyber-defense competition prep and general lab operations.',
    ],
  },
  {
    role: 'Vice President',
    org: 'Signal-9 Cybersecurity Club',
    period: 'September 2025 – Present',
    location: 'Capitol Technology University',
    points: [
      'Help organize practice sessions, workshops, and competition teams.',
      'Coordinate members for CTFs and collaborative security projects.',
    ],
  },
  {
    role: 'Educator / Guest Experience',
    org: 'Lululemon',
    period: 'August 2025 – Present',
    location: 'Annapolis, MD',
    points: [
      'Deliver a high standard of guest experience in a fast-paced retail floor.',
      'Balance a customer-facing role alongside a full course load and lab work.',
    ],
  },
]

// ── Certifications ───────────────────────────────────────────────────────────
export const certifications = [
  { name: 'CompTIA Security+ (SY0-701)', issuer: 'CompTIA', year: '[Year]' },
]

// ── Competitions ─────────────────────────────────────────────────────────────
export const competitions = [
  'MACCDC',
  'eCitadel',
  'HiveStorm',
  'MAGIC CTF',
  'Emagine CTF',
]

// ── Projects ─────────────────────────────────────────────────────────────────
// `featured: true` renders the wide, highlighted card (used for this website).
// `icon` maps to a lucide-react icon name — see Projects.jsx for the mapping.
export const projects = [
  {
    featured: true,
    icon: 'server',
    title: 'This Website — Self-Hosted Portfolio',
    blurb:
      'The site you’re reading. Not hosted by a platform: I own every layer, ' +
      'from the React frontend down to the server it runs on.',
    stack: [
      'React + Vite',
      'Tailwind CSS',
      'Ubuntu Server (VM)',
      'Nginx',
      'Cloudflare Tunnel',
      'Custom domain',
    ],
    points: [
      'Built as a static single-page app and served by Nginx from /var/www/4xm.',
      'Exposed publicly through a Cloudflare Tunnel — no router ports forwarded.',
      'Firewall-hardened host; planned migration to dedicated physical hardware.',
    ],
  },
  {
    icon: 'bot',
    title: 'OpenClaw — Local AI Agent',
    blurb:
      'A low-cost/no-cost personal AI assistant that runs on my own hardware ' +
      'instead of a paid API.',
    stack: ['Ollama', 'Local LLMs', 'Telegram bot', 'SearXNG'],
    points: [
      'Runs local models through Ollama for private, offline-capable inference.',
      'Telegram bot integration for a simple chat interface from anywhere.',
      'SearXNG wired in for live web search and current-events lookups.',
    ],
  },
  {
    icon: 'network',
    title: 'Personal Web Server / Homelab',
    blurb:
      'The infrastructure everything else runs on — a self-hosted Linux ' +
      'environment I administer end to end.',
    stack: ['Linux', 'DNS / domain', 'Cloudflare Tunnel', 'systemd'],
    points: [
      'Linux server administration: users, services, updates, and backups.',
      'DNS and custom-domain setup pointed at self-hosted services.',
      'Secure public exposure through Cloudflare Tunnel instead of open ports.',
    ],
  },
  {
    icon: 'shield',
    title: 'Cyber Competition Firewall Hardening',
    blurb:
      'Firewall work for cyber-defense competitions — keeping scored services ' +
      'alive under active pressure.',
    stack: ['pfSense', 'Packet filtering', 'NAT'],
    points: [
      'pfSense configuration, packet filtering, and NAT/rule analysis.',
      'Backup verification and traffic visibility for fast incident response.',
      'Preserved scored services while tightening the ruleset.',
    ],
  },
  {
    icon: 'terminal',
    title: 'Ubuntu Server Hardening',
    blurb:
      'A repeatable checklist for locking down a fresh Ubuntu host before it ' +
      'ever faces the internet.',
    stack: ['UFW', 'Fail2ban', 'SSH', 'auditd'],
    points: [
      'UFW firewall rules, SSH hardening, and user/permission auditing.',
      'Service and open-port review to shrink the attack surface.',
      'Log analysis and a verified backup routine.',
    ],
  },
  {
    icon: 'route',
    title: 'Networking Labs',
    blurb:
      'Hands-on network engineering labs covering the routing and switching ' +
      'fundamentals behind secure networks.',
    stack: ['Cisco Packet Tracer', 'VLANs', 'OSPF', 'ACLs'],
    points: [
      'VLANs, inter-VLAN routing, and NAT/PAT across multi-campus topologies.',
      'Access control lists and dynamic routing with OSPF and EIGRP.',
      'VPN / GRE tunneling concepts, documented in APA-format lab reports.',
    ],
  },
]

// ── Skills (grouped) ─────────────────────────────────────────────────────────
export const skillGroups = [
  {
    category: 'Cybersecurity',
    items: ['Firewall Hardening', 'CTFs', 'Cyber Defense', 'Security+', 'Log Analysis'],
  },
  {
    category: 'Networking',
    items: ['VLANs', 'Inter-VLAN Routing', 'NAT / PAT', 'ACLs', 'OSPF', 'EIGRP', 'Cisco Packet Tracer'],
  },
  {
    category: 'Linux / SysAdmin',
    items: ['Linux', 'Ubuntu Server', 'UFW', 'Fail2ban', 'SSH Hardening', 'systemd', 'Bash'],
  },
  {
    category: 'Web / Self-Hosting',
    items: ['Nginx', 'Cloudflare Tunnel', 'pfSense', 'DNS', 'Docker (basics)', 'VMware'],
  },
  {
    category: 'Programming',
    items: ['C++', 'HTML / CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Data Structures'],
  },
  {
    category: 'AI / Tooling',
    items: ['Ollama', 'Local LLMs', 'SearXNG', 'Git / GitHub'],
  },
]

// ── Coursework ───────────────────────────────────────────────────────────────
export const coursework = [
  {
    area: 'Networking',
    topics: ['Routing & switching', 'VLANs & subnetting', 'Network security', 'Packet Tracer labs'],
  },
  {
    area: 'Cybersecurity',
    topics: ['Security fundamentals', 'Firewalls & hardening', 'Incident response', 'CTF practice'],
  },
  {
    area: 'Databases',
    topics: ['Schema normalization', 'SQL', 'Sequences & triggers', 'Data modeling'],
  },
  {
    area: 'Programming & Data Structures',
    topics: ['C++ / OOP', 'Linked lists', 'Stacks & queues', 'Sorting algorithms'],
  },
  {
    area: 'Systems Administration',
    topics: ['Linux administration', 'Server hardening', 'User & service management', 'Backups'],
  },
]

// Nav order — the id must match the <section id="..."> in App.jsx
export const navItems = [
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'coursework', label: 'coursework' },
  { id: 'contact', label: 'contact' },
]
