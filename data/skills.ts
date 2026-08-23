export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'FRONTEND',
    skills: ['React', 'Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML/CSS']
  },
  {
    id: 'backend',
    number: '02',
    title: 'BACKEND',
    skills: ['Node.js', 'Express', 'FastAPI', 'Python']
  },
  {
    id: 'database',
    number: '03',
    title: 'DATABASE',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma', 'Database Management']
  },
  {
    id: 'tools',
    number: '04',
    title: 'TOOLS & METHODS',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'CI/CD', 'Data Annotation']
  },
  {
    id: 'security',
    number: '05',
    title: 'SECURITY',
    skills: ['Application Security', 'API Security', 'Web Security', 'Network Security Support']
  },
  {
    id: 'cloud',
    number: '06',
    title: 'CLOUD & AI',
    skills: ['AWS', 'Cloud Fundamentals', 'Artificial Intelligence', 'Data Collection']
  }
];
