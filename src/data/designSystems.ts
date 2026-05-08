export interface DsItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const designSystems: DsItem[] = [
  {
    id: 'token-driven',
    icon: '◈',
    title: 'Token-driven UI',
    description:
      'Integrated Figma Token Studio across teams to enable token-driven workflows, reducing design-to-code inconsistencies across 3 product teams.',
  },
  {
    id: 'component-arch',
    icon: '⬡',
    title: 'Component architecture',
    description:
      'Built 130+ reusable components across Boeing, Bayer, and healthcare platforms — architected for scalability, accessibility, and cross-team adoption.',
  },
  {
    id: 'documentation',
    icon: '◎',
    title: 'Documentation',
    description:
      'Built Storybook-powered documentation sites that bridge design and engineering — reducing ambiguity and onboarding time for new team members.',
  },
  {
    id: 'accessibility',
    icon: '△',
    title: 'WCAG accessibility',
    description:
      'All components built to WCAG standards — semantic HTML, keyboard navigation, screen reader support, and contrast compliance baked in by default.',
  },
  {
    id: 'performance',
    icon: '○',
    title: 'Performance optimisation',
    description:
      'Optimised Angular and React components for Core Web Vitals — including a 30% load time reduction on the ICICI Robo Mutual Fund application.',
  },
  {
    id: 'ai-dev',
    icon: '□',
    title: 'AI-assisted development',
    description:
      'Actively leverage GitHub Copilot, Claude Code, and Gemini CLI to accelerate frontend workflows — staying at the leading edge of engineering productivity.',
  },
];
