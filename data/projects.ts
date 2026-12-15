export interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  stack: string[];
  features: string[];
  github: string;
  live: string;
  image: string;
  alt: string;
}

export const projects: Project[] = [
  {
    id: 'mpesa-tracker',
    number: '01',
    category: 'FULL STACK',
    title: 'M-Pesa Expense Tracker',
    subtitle: 'Turn your M-Pesa messages into a real budget',
    description: 'A personal finance app that reads your M-Pesa SMS messages and PDF statements and turns them into a clear picture of where your money actually goes. I built it to solve my own problem of never knowing where my money disappeared to every month.',
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    features: [
      'Parses M-Pesa SMS and PDF statements automatically',
      'Auto categorizes spending and learns from your corrections',
      'Supabase auth with row level security so everyone only sees their own data',
      'JWT verified on every request',
      'Dashboard with monthly spending trends'
    ],
    github: 'https://github.com/Ronaldkim807/mpesa-tracker',
    live: 'https://mpesa-tracker-one.vercel.app/login',
    image: '/projects/mpesa-tracker/dashboard.png',
    alt: 'M-Pesa Expense Tracker dashboard'
  },
  {
    id: 'nairobi-lb',
    number: '02',
    category: 'FULL STACK',
    title: 'NairobiL&B',
    subtitle: 'Event Booking System',
    description: 'A comprehensive event management platform for discovering, booking, and managing events in Nairobi and beyond.',
    role: 'Full Stack Developer',
    stack: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'M-Pesa', 'OpenAI'],
    features: [
      'Secure user authentication',
      'Real-time ticket availability',
      'M-Pesa STK Push payments',
      'Role-based dashboards (users, organizers, admins)',
      'OpenAI-powered chatbot for support'
    ],
    github: 'https://github.com/Ronaldkim807',
    live: 'https://nairobi-lb.vercel.app',
    image: '/projects/nairobi-lb/dashboard.png',
    alt: 'NairobiL&B event booking dashboard'
  },
  {
    id: 'taxconnect',
    number: '03',
    category: 'FULL STACK',
    title: 'TaxConnect',
    subtitle: 'Visitor Feedback & Service Tracking System',
    description: 'A visitor feedback and service-tracking system for KRA\'s Times Tower, letting staff log taxpayer visits and automatically email feedback links.',
    role: 'Software Developer Intern',
    stack: ['Angular', 'TypeScript', 'Node.js', 'PostgreSQL', 'FastAPI'],
    features: [
      'Visitor logging system',
      'Automated email feedback links',
      'Role-based login',
      'Floor and officer management',
      'Complaints handling',
      'Reporting tools with average ratings and feedback trends'
    ],
    github: 'https://github.com/Ronaldkim807',
    live: '',
    image: '/projects/taxconnect/dashboard.png',
    alt: 'TaxConnect visitor feedback system'
  },
  {
    id: 'ai-lms',
    number: '04',
    category: 'AI',
    title: 'AI-LMS',
    subtitle: 'AI-Powered Learning Management System',
    description: 'A web-based platform designed to enhance online learning using artificial intelligence.',
    role: 'Full Stack Developer',
    stack: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'AI Technologies'],
    features: [
      'User role management',
      'Personalized course suggestions',
      'AI-powered learning enhancements',
      'Progress tracking'
    ],
    github: 'https://github.com/Ronaldkim807',
    live: 'https://ai-lms.vercel.app',
    image: '/projects/ai-lms/dashboard.png',
    alt: 'AI-LMS learning platform dashboard'
  },
  {
    id: 'portfolio-v2',
    number: '05',
    category: 'WEB',
    title: 'Portfolio V2',
    subtitle: 'Modern Portfolio Website',
    description: 'A modern, minimal technical editorial portfolio built with Next.js, TypeScript, and Tailwind CSS. Features scroll progress, WhatsApp integration, and responsive design.',
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    features: [
      'Minimal Technical Editorial design',
      'Scroll progress indicator',
      'WhatsApp integration',
      'Fully responsive',
      'Deployed on Vercel'
    ],
    github: 'https://github.com/Ronaldkim807/Portfolio-V2',
    live: 'https://ronaldkimutai.vercel.app',
    image: '/projects/portfolio-v2/website.png',
    alt: 'Portfolio V2 website homepage'
  },
  {
    id: 'auto-proto',
    number: '06',
    category: 'TOOL',
    title: 'Auto Proto',
    subtitle: 'Prototype Generation Tool',
    description: 'Tool used to generate prototypes for FastAPI-based applications, modified during KRA internship.',
    role: 'Software Developer',
    stack: ['FastAPI', 'Python', 'PostgreSQL'],
    features: [
      'Prototype generation',
      'API scaffolding',
      'Database integration',
      'Code automation'
    ],
    github: 'https://github.com/Ronaldkim807',
    live: '',
    image: '/projects/auto-proto/dashboard.png',
    alt: 'Auto Proto tool interface'
  },
  {
    id: 'brillz-motors',
    number: '07',
    category: 'WEB',
    title: 'Brillz Motors',
    subtitle: 'Automotive Website',
    description: 'Modern website for automotive dealership and services.',
    role: 'Web Developer',
    stack: ['HTML', 'CSS', 'JavaScript'],
    features: ['Responsive design', 'Contact form', 'Gallery', 'Services showcase'],
    github: 'https://github.com/Ronaldkim807',
    live: 'https://brillz-motors.vercel.app',
    image: '/projects/brillz-motors/website.png',
    alt: 'Brillz Motors website homepage'
  },
  {
    id: 'security-lab-notes',
    number: '08',
    category: 'SECURITY',
    title: 'Security Lab Notes',
    subtitle: 'Write-ups from PortSwigger Web Security Academy',
    description: 'A running collection of notes from labs I solve on PortSwigger\'s Web Security Academy using Burp Suite. Each write-up covers the vulnerability I found, how I found it and how to fix it.',
    role: 'Security Learner',
    stack: ['Burp Suite', 'PortSwigger Academy', 'Markdown'],
    features: [
      'Vulnerability found and how it was exploited',
      'Step by step reproduction',
      'Root cause and fix for each lab'
    ],
    github: 'https://github.com/Ronaldkim807/security-lab-notes',
    live: '',
    image: '/projects/security-lab-notes/notes.png',
    alt: 'Security lab notes repository'
  }
];
