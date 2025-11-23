import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import { visionTool } from '@sanity/vision';
import project from './schemas/project';
import post from './schemas/post';
import siteSettings from './schemas/siteSettings';

export default defineConfig({
  name: 'default',
  title: 'Urban Oasis CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  plugins: [deskTool(), visionTool()],
  schema: {
    types: [project, post, siteSettings],
  },
});
