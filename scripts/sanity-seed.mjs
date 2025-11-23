import { createClient } from '@sanity/client';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_READ_TOKEN;

if (!projectId || !token) {
  console.error('Missing Sanity credentials. Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN.');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2023-10-25',
  token,
  useCdn: false,
});

const siteSettingsDoc = {
  _id: 'siteSettingsSingleton',
  _type: 'siteSettings',
  studioName: 'Urban Oasis Interiors',
  tagline: 'Design studio · Harare & diaspora',
  heroHeadline: 'Curating soulful interiors for modern African living',
  heroSubheading:
    'From bespoke kitchens to spa-inspired bathrooms, we translate your vision into layered, livable spaces.',
  services: ['Kitchens', 'Bathrooms', 'Full-home renos', 'Custom cabinetry', 'Remote design', 'Lighting design'],
  testimonials: [
    { quote: 'They made our Glen Lorne rebuild effortless even while we were abroad.', name: 'Nyasha & Kuda', location: 'London → Harare' },
    { quote: 'Weekly updates and shared documents meant zero surprises.', name: 'Simba', location: 'Borrowdale' },
    { quote: 'Every millimeter was considered. The result feels tailored to our family.', name: 'The Maseko family', location: 'Bulawayo' },
  ],
  contactEmail: 'hello@urbanoasis.studio',
  phone: '+263 77 123 4567',
  address: 'Studio 4B, Sam Levy Village · Appointment only',
};

const demoProjects = [
  {
    _id: 'glen-lorne-marble-kitchen',
    _type: 'project',
    title: 'Glen Lorne · Marble & brass kitchen',
    summary: 'A full gut renovation featuring Calacatta countertops, custom brass shelving, and hidden storage.',
    featured: true,
    status: 'COMPLETED',
    location: 'Glen Lorne',
    year: '2025',
    slug: { _type: 'slug', current: 'glen-lorne-kitchen' },
    body: [],
  },
  {
    _id: 'borrowdale-spa-suite',
    _type: 'project',
    title: 'Borrowdale · Spa bathroom suite',
    summary: 'Microcement walls, fluted glass, and custom stone soaking tub for a boutique hotel feel.',
    featured: true,
    status: 'IN_PROGRESS',
    location: 'Borrowdale',
    year: '2025',
    slug: { _type: 'slug', current: 'borrowdale-bathroom' },
    body: [],
  },
  {
    _id: 'umwinsidale-villa',
    _type: 'project',
    title: 'Umwinsidale · Hilltop villa',
    summary: 'Open-plan living anchored by sculptural ceilings and built-in joinery for an executive retreat.',
    featured: false,
    status: 'PLANNING',
    location: 'Umwinsidale',
    year: '2026',
    slug: { _type: 'slug', current: 'umwinsidale-villa' },
    body: [],
  },
];

const demoPosts = [
  {
    _id: 'color-trends-2025',
    _type: 'post',
    title: '2025 Color Trends for Luxe Interiors',
    excerpt: 'Earthy neutrals meet jewel tones—how we specify palettes that still feel timeless.',
    slug: { _type: 'slug', current: '2025-color-trends' },
    publishedAt: new Date().toISOString(),
    body: [],
  },
  {
    _id: 'spa-bathroom-guide',
    _type: 'post',
    title: 'Planning a Spa Bathroom, Step-by-step',
    excerpt: 'From hydrotherapy fixtures to hidden storage, here is our repeatable playbook.',
    slug: { _type: 'slug', current: 'spa-bathroom-guide' },
    publishedAt: new Date().toISOString(),
    body: [],
  },
];

async function seed() {
  console.log(`Seeding Sanity dataset "${dataset}" in project ${projectId}...`);

  const tx = client.transaction();
  tx.createOrReplace(siteSettingsDoc);
  demoProjects.forEach((project) => tx.createOrReplace(project));
  demoPosts.forEach((post) => tx.createOrReplace(post));

  await tx.commit();
  console.log('✅ Sanity seed complete.');
}

seed().catch((error) => {
  console.error('Sanity seed failed:', error.message);
  process.exit(1);
});
