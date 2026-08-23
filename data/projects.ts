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
    id: 'nairobi-lb',
    number: '01',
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
    github: 'https://github.com/Ronaldkim807/nairobi-lb',
    live: 'https://nairobi-lb.vercel.app',
    image: '/projects/nairobi-lb/dashboard.png',
    alt: 'NairobiL&B event booking dashboard'
  },
  {
    id: 'taxconnect',
    number: '02',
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
    number: '03',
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
    github: 'https://github.com/Ronaldkim807/ai-lms',
    live: 'https://ai-lms.vercel.app',
    image: '/projects/ai-lms/dashboard.png',
    alt: 'AI-LMS learning platform dashboard'
  },
  {
    id: 'portfolio',
    number: '04',
    category: 'WEB',
    title: 'Portfolio Website',
    subtitle: 'Personal Portfolio',
    description: 'Modern, responsive React portfolio built with TypeScript, React Router and custom CSS.',
    role: 'Web Developer',
    stack: ['React', 'TypeScript', 'React Router', 'CSS'],
    features: [
      'Responsive design',
      'CI/CD pipeline',
      'Automatic deployment',
      'Deployed on Netlify'
    ],
    github: 'https://github.com/Ronaldkim807/portfolio',
    live: 'https://ronaldkimutai.netlify.app/',
    image: '/projects/portfolio/website.png',
    alt: 'Portfolio website homepage'
  },
  {
    id: 'auto-proto',
    number: '05',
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
    number: '06',
    category: 'WEB',
    title: 'Brillz Motors',
    subtitle: 'Automotive Website',
    description: 'Modern website for automotive dealership and services.',
    role: 'Web Developer',
    stack: ['HTML', 'CSS', 'JavaScript'],
    features: ['Responsive design', 'Contact form', 'Gallery', 'Services showcase'],
    github: 'https://github.com/Ronaldkim807/brillz-motors',
    live: 'https://brillz-motors.vercel.app',
    image: '/projects/brillz-motors/website.png',
    alt: 'Brillz Motors website homepage'
  }
];
