import content from './content.json';
export const {
  person,
  projects,
  experience,
  projectAttributions,
  skillGroups,
  education,
  certifications,
  process: workflow,
} = content;
export type Project = (typeof projects)[number];
export const projectFilters = [
  'All',
  'Web Applications',
  'Mobile Applications',
  'Enterprise',
  'E-commerce',
  'CRM & Business Operations',
  'Generative AI',
  'Artificial Intelligence',
  'Academic',
];
export const siteUrl = process.env.SITE_URL?.replace(/\/$/, '');
export const publicPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || null;
