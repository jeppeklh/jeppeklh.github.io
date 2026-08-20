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
    'I work as a fullstack developer at Computation ApS and am continuing a software development top-up after completing the Computer Science programme at UCL. Outside work, I build small terminal tools and open-source projects.',
  email: 'jeppeklh@hotmail.com',
  github: 'https://github.com/jeppeklh',
};
