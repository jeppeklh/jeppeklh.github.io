export interface SiteIdentity {
  name: string;
  role: string;
  location?: string;
  currentCompany: string;
  intro: string;
  about: string;
  email: string;
  github: string;
  linkedin?: string;
}

export const siteIdentity: SiteIdentity = {
  name: 'Jeppe Lynge',
  role: 'Fullstack developer',
  currentCompany: 'Computation ApS',
  intro:
    'I build web applications, APIs, and terminal tools across .NET, React, TypeScript, SQL Server, Python, and Go.',
  about:
    'Fullstack developer focused on software that stays understandable as it grows. Recent work spans web applications, REST APIs, database integration, developer tooling, and a Python-based scheduling engine.',
  email: 'jeppeklh@hotmail.com',
  github: 'https://github.com/jeppeklh',
};
