export interface SkillRow {
  category: string;
  tags: string;
}

export const skills: SkillRow[] = [
  { category: 'Frameworks',      tags: 'React, Next.js, Angular, TypeScript' },
  { category: 'Design Systems',  tags: 'Storybook, Figma Token Studio, Design Tokens' },
  { category: 'Styling',         tags: 'Tailwind CSS, Material UI, Angular Material' },
  { category: 'Standards',       tags: 'WCAG, Performance, Responsive Design' },
  { category: 'Tools',           tags: 'Vite, GitHub Copilot, Claude Code, Agile' },
];
