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
    id: 'kra',
    period: '05/2026 – 08/2026',
    company: 'Kenya Revenue Authority (KRA)',
    role: 'Software Developer Intern',
    location: 'Nairobi, Kenya',
    responsibilities: [
      'Built a web application using Angular, TypeScript, Node.js and PostgreSQL, covering both frontend and backend development',
      'Modified and used the Auto Proto tool to generate prototypes for the FastAPI-based TaxConnect application',
      'Designed and built TaxConnect, a visitor feedback and service-tracking system for KRA\'s Times Tower',
      'Grew TaxConnect into a fuller platform with role-based login, floor and officer management, complaints handling and reporting tools',
      'Tested system functionality and APIs using Postman, including work on the Electronic Tax Invoice Management System (ETIMS)'
    ]
  },
  {
    id: 'uberai',
    period: '09/2025 – Present',
    company: 'UberAI Solution',
    role: 'AI Data Collection & Annotation Contributor',
    location: 'Nairobi, Kenya',
    responsibilities: [
      'Complete AI data collection and annotation tasks for AI and machine learning projects',
      'Collect image and audio data based on project instructions and quality requirements',
      'Review and edit submitted data to make sure it meets the required standards',
      'Work on tasks such as taking photos and recording audio while maintaining accuracy and following project guidelines'
    ],
    current: true
  }
];
