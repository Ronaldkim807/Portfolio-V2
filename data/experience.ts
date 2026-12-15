export interface Experience {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  responsibilities: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    id: 'fincorp',
    period: '09/2026 – 11/2026',
    company: 'Fincorp Credit Limited',
    role: 'Software Developer & IT Support Intern',
    location: 'Nairobi, Kenya',
    responsibilities: [
      'Contributed to the Fincash Recommendation Engine, helping customers access loans and qualify for credit limit increases',
      'Built and deployed the engine\'s REST API on a Linux server, containerized it with Docker and exposed it securely using Cloudflare Tunnel',
      'Designed gating rules for customer analysis that determine eligibility before recommendations are made',
      'Developed user authentication with resource-based access control, integrated with company Microsoft accounts so staff sign in securely',
      'Built with Next.js, Python, Flask, FastAPI and Supabase, using Git and GitHub for version control',
      'Provided IT support to staff, diagnosing and resolving hardware, software and network problems'
    ]
  },
  {
    id: 'kra',
    period: '05/2026 – 08/2026',
    company: 'Kenya Revenue Authority (KRA)',
    role: 'IT & Software Developer Intern (Industrial Attachment)',
    location: 'Nairobi, Kenya',
    responsibilities: [
      'Built a web application using Angular, TypeScript, Node.js and PostgreSQL, covering both frontend and backend development',
      'Took part in developing the Auto Proto tool to generate prototypes for the FastAPI-based TaxConnect application',
      'Designed and built TaxConnect, a visitor feedback and service-tracking system for KRA\'s Times Tower, letting staff log taxpayer visits and automatically email a one-click feedback link once service is done, no account or login needed',
      'Grew TaxConnect into a fuller platform with role-based login, floor and officer management, complaints handling, and reporting tools showing average ratings and feedback trends for managers',
      'Tested system functionality and APIs using Postman, including work on the Electronic Tax Invoice Management System (eTIMS)'
    ]
  },
  {
    id: 'uberai',
    period: '09/2025 – 10/2026',
    company: 'Uber AI Solution',
    role: 'AI Data Collection & Annotation Contributor',
    location: 'Nairobi, Kenya',
    responsibilities: [
      'Completed AI data collection and annotation tasks for AI and machine learning projects',
      'Collected image and audio data based on project instructions and quality requirements',
      'Reviewed and edited submitted data to make sure it met the required standards',
      'Worked on tasks such as taking photos and recording audio while maintaining accuracy and following project guidelines'
    ]
  }
];