export interface EducationEntry {
  program: string;
  institution: string;
  note?: string;
  start: string;
  end: string;
  summary?: string;
}

export interface ResumeProfile {
  education: EducationEntry[];
  technicalSummary: string;
}

export const resumeProfile: ResumeProfile = {
  education: [
    {
      program: 'Professional Bachelor in Software Development',
      institution: 'Erhvervsakademi SydVest (EASV)',
      note: 'Top-up',
      start: 'Aug 2026',
      end: 'Jan 2028',
      summary: 'Ongoing top-up degree in software development.',
    },
    {
      program: 'Datamatiker',
      institution: 'UCL University College',
      start: 'Feb 2024',
      end: 'Jun 2026',
      summary:
        'Focused on app development and machine learning. Final project completed in collaboration with Computation ApS.',
    },
  ],
  technicalSummary:
    'I currently work mostly with .NET/C#, React, TypeScript, SQL Server, Python, Go, GitHub, Docker, and Azure.',
};
