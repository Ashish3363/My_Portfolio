// Single source of truth for portfolio content.
// Edit this file to update text everywhere.

export const profile = {
  name: 'Ashish Kumar',
  title: 'Software Engineer',
  intro:
    'Passionate about AI and scalable systems, building reliable, data-driven products where intelligence meets real-world impact.',
  email: 'ashishsingh3363@gmail.com',
  github: 'https://github.com/Ashish3363',
  linkedin: 'https://www.linkedin.com/in/ashish-kumar-772797231/',
  resume: 'https://drive.google.com/file/d/1VMm0enS-ylC4k9IGiaZDlsx0bfAyauHC/view?usp=sharing',
  // Direct download link for the same file.
  resumeDownload: 'https://drive.google.com/file/d/1VMm0enS-ylC4k9IGiaZDlsx0bfAyauHC/view?usp=sharing',
};

export const about = {
  heading: 'About Me?',
  body: `Hi i'm Ashish Kumar, currently working as an FullStack Developer Intern at ARTPARK, IISc Bangalore, contributing to Project - an Early Warning System for Vector Borne Disease, with a strong background in full-stack development, AI systems, and scalable application development.`,
  pillars: [
    'AI / ML',
    'Backend architecture',
    'Full-stack applications',
    'Real-world automation',
    'Problem solving',
  ],
  education: [
    {
      degree: 'MCA',
      school: 'Kristu Jayanti (Deemed to be University)',
      years: '2024 — 2026',
    },
    {
      degree: 'BCA',
      school: 'Techno Main Salt Lake',
      years: '2019 — 2022',
    },
  ],
};

export const currentWork = {
  title: 'ARTPARK, @ IISc Bangalore',
  role: 'Associate Software Engineer',
  period: 'Present',
  subtitle: 'Early Warning System for Vector Borne Disease ',
  description:
    'Real-time dengue surveillance and forecasting platform deployed across Andhra Pradesh, Odisha, and Karnataka, with analysis from state to district, mandal/block, and ward level. Combines IHIP surveillance, weather, and rainfall data with ML forecasts to detect hotspots and predict future case risk.',
  highlights: [
    'Integrated Keycloak SSO for secure, centralized authentication and role-based access across the platform',
    'Instrumented Mixpanel analytics end to end, tracking sessions, page views, filters, user roles, and dashboard usage to measure engagement and feature adoption',
    'Built hotspot detection, outbreak prediction, and interactive heat maps',
    'Developed FastAPI services and integrated them with React dashboards',
    'Optimized PostgreSQL queries for faster multi-level data loads',
  ],
  stack: ['React.js', 'FastAPI', 'PostgreSQL', 'Keycloak (SSO)', 'Mixpanel', 'Docker'],
  tagline: 'Using technology to fight real-world healthcare challenges.',
};

export const projects = [
  {
    id: 'connect-me',
    title: 'Connect Me ',
    blurb:
      'Designed and deployed a real-time hyperlocal chat platform where users discover and join location-based rooms to talk with people physically nearby, with proximity-gated private messaging.',
    tagline: 'Conversations with people right around you.',
    bullets: [
      'Location-based room discovery (1 km radius)',
      'Real-time group chat over WebSockets',
      'Proximity-gated private messaging',
      'Redis pub/sub, rate limiting & 24h auto-expiry',
    ],
    stack: ['React', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Redis', 'WebSockets'],
    category: 'Full Stack',
    cover: { bg: '#ff7a59', fg: '#0f1b2d' },
    link: 'https://github.com/Ashish3363/Connect_Me',
    demo: 'https://connect-me-wine.vercel.app/',
  },
  {
    id: 'id-tie',
    title: 'ID-TIE Monitor System',
    blurb:
      'Smart attendance system that verifies attendance only when face matches, ID card is detected, and tie is detected.',
    tagline: 'Attendance with intelligence.',
    bullets: [
      'Face match verification',
      'ID card detection',
      'Tie detection',
      'Multi-modal verification pipeline',
    ],
    stack: ['YOLO', 'FastAPI', 'React', 'MongoDB'],
    category: 'Computer Vision',
    cover: { bg: '#f1e6d2', fg: '#0f1b2d' },
    link: 'https://github.com/Ashish3363/IDTIE-Monitoring-System-Frontend',
  },
  {
    id: 'jarvis',
    title: 'JARVIS AI Assistant',
    blurb:
      'A local AI assistant with semantic search and document retrieval, runs entirely on your machine.',
    tagline: 'Private AI assistant running locally.',
    bullets: [
      'Ollama + TinyLlama',
      'Pinecone vector store',
      'Semantic search',
      'Hybrid response system',
    ],
    stack: ['Ollama', 'TinyLlama', 'Pinecone', 'Python'],
    category: 'AI / LLM',
    cover: { bg: '#2340c4', fg: '#f1e6d2' },
    link: 'https://github.com/Ashish3363/JARVIS---Personal-AI-Assistant',
  },
  {
    id: 'live-transcript',
    title: 'Live Transcript Web App',
    blurb:
      'Real-time speech-to-text web application using browser speech APIs.',
    tagline: 'Speech, transcribed live.',
    bullets: [
      'Realtime transcription',
      'Browser-native APIs',
      'Low-latency stream',
      'Lightweight web UI',
    ],
    stack: ['JavaScript', 'Web Speech API', 'React'],
    category: 'Web App',
    cover: { bg: '#e8b23a', fg: '#0f1b2d' },
    link: 'https://github.com/Ashish3363/LiveScribe',
  },
];

export const experience = [];

export const skills = [
  // {
  //   group: 'AI / ML',
  //   items: ['NumPy', 'Pandas', 'Scikit-learn', 'NLP', 'Computer Vision'],
  // },
  {
    group: 'Backend',
    items: ['FastAPI', 'Rest APIs', "Web Sockets", "Swagger"],
  },
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', "TypeScript", "JavaScript"],
  },
  {
    group: 'Database',
    items: ['MongoDB', 'PostgreSQL', 'Pinecone', 'MySQL', 'Supabase'],
  },
  {
    group: 'DevOps',
    items: ['Docker', 'Git', 'GitHub', 'CI/CD'],
  },
  {
    group: 'Testing',
    items: ['Playwright', 'Pytest']
  },
  {
    group: 'Other',
    items: ['Mixpanel', 'Keycloak', 'JWT', 'Role-Based Access Control'],
  },
];

export const achievements = [
  {
    title: 'Azure Fundamentals',
    issuer: 'Microsoft',
    link: 'https://drive.google.com/file/d/1pYWoHsvGhnqFlCXY2cU77sK6F7Wghcsp/view?usp=sharing',
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    link: 'https://drive.google.com/file/d/1oVyKmfxvTBDwxfhLJoY06UW-a8fiBqrx/view?usp=sharing',
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    link: 'https://drive.google.com/file/d/1TaVvOvGYYYZhcwnSlCO4NHKyR-GykRFn/view?usp=sharing',
  },
];
