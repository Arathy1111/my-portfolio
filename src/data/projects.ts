export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  label: string;
  title: string;
  description: string;
  tags: string[];
  metrics: Metric[];
  year: string;
  role: string;
  company: string;
}

export const projects: Project[] = [
  {
    id: 'boeing',
    label: 'Aviation · Design System',
    title: 'Boeing Design Language System',
    description:
      "Built and documented Boeing's enterprise Design Language System end-to-end — 60+ Angular components with a dedicated documentation site, enabling consistent UI delivery across engineering teams globally.",
    tags: ['Angular', 'Storybook', 'Design Tokens', 'Documentation'],
    metrics: [
      { value: '60+', label: 'Components' },
      { value: '1',   label: 'Docs site' },
    ],
    year: '2023',
    role: 'Design Technologist',
    company: 'Frog / Capgemini',
  },
  {
    id: 'bayer',
    label: 'Agriculture · Global Platform',
    title: 'Bayer Crop Science',
    description:
      "Led frontend development for Bayer's global Crop Science platform (bayer.com) — architecting 60+ reusable Drupal 8 UI components within a 6-member team, serving millions of users across markets worldwide.",
    tags: ['Drupal 8', 'HTML5', 'CSS3', 'Responsive'],
    metrics: [
      { value: '60+', label: 'UI Components' },
      { value: '6',   label: 'Member team' },
    ],
    year: '2019',
    role: 'System Engineer',
    company: 'TCS',
  },
  {
    id: 'qatar',
    label: 'Aviation · E-Commerce',
    title: 'Qatar Airways Booking & Payment',
    description:
      "Owned UI component development for Qatar Airways' revenue-critical booking and payment flows across web and mobile — driving A/B testing initiatives that improved user engagement and conversion rates.",
    tags: ['Angular', 'HTML5', 'CSS3', 'A/B Testing', 'Mobile'],
    metrics: [
      { value: 'Web', label: '+ Mobile' },
      { value: 'A/B', label: 'Testing' },
    ],
    year: '2021',
    role: 'Senior Consultant',
    company: 'Virtusa',
  },
  {
    id: 'healthcare',
    label: 'Healthcare · Web Platform',
    title: 'Healthcare Platform',
    description:
      'Delivered a responsive healthcare platform using Next.js, Tailwind CSS, and Strapi CMS — with 30+ reusable React and Material UI components, cutting design-to-dev handoff time by ~40%.',
    tags: ['Next.js', 'Tailwind CSS', 'Strapi CMS', 'React', 'Material UI'],
    metrics: [
      { value: '30+',  label: 'Components' },
      { value: '~40%', label: 'Faster handoff' },
    ],
    year: '2024',
    role: 'Design Technologist',
    company: 'Frog / Capgemini',
  },
];
