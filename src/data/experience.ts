export interface ExperienceEntry {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  summary: string[];
  highlights?: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    company: 'Computation ApS',
    role: 'Fullstack developer',
    start: 'Jan 2026',
    end: 'Present',
    summary: [
      'Staff scheduling software for Danish hospitals.',
      'React/TypeScript frontend, C#/.NET APIs, SQL Server, Python scheduling engine and Azure deployment.',
    ],
    highlights: [
      'Work across frontend, backend, and database integration rather than a single layer.',
      'Contribute to deployment and DevOps workflows in Azure.',
    ],
  },
];
