export interface ExperienceEntry {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  summary: string;
  highlights?: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    company: 'Computation ApS',
    role: 'Fullstack developer, student job',
    start: 'Jul 2026',
    end: 'Present',
    summary:
      'Building web applications with .NET/C# backend and React/TypeScript frontend, with additional work across REST APIs, SQL Server integration, a Python-based scheduling engine, and Azure deployment.',
    highlights: [
      'Work across frontend, backend, and database integration rather than a single layer.',
      'Contribute to deployment and DevOps workflows in Azure.',
    ],
  },
  {
    company: 'Computation ApS',
    role: 'Fullstack developer, internship',
    start: 'Jan 2026',
    end: 'Mar 2026',
    summary:
      'Worked on fullstack development with C#/.NET, React, TypeScript, SQL Server, and Python during a focused internship period.',
    highlights: [
      'Built practical experience across the same stack now used in my current role.',
    ],
  },
];
