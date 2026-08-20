export interface AboutProfile {
  philosophy: string;
  currentFocus: string;
  interests: string[];
}

export const aboutProfile = {
  philosophy:
    'I like software with explicit boundaries, practical abstractions, and tooling that makes day-to-day work easier. I am especially drawn to projects where product decisions and technical decisions have to stay understandable together.',
  currentFocus:
    'Alongside work, I am continuing my software development studies after completing a Computer Science degree with a focus on app development and machine learning.',
  interests: [
    'application architecture',
    'developer tooling',
    'product engineering',
    'backend systems',
    'terminal interfaces',
  ],
} satisfies AboutProfile;
