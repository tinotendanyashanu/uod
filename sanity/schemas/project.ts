import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'summary', type: 'text', rows: 3, title: 'Summary' }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'location', type: 'string', title: 'Location' }),
    defineField({ name: 'year', type: 'string', title: 'Year' }),
    defineField({
      name: 'status',
      type: 'string',
      options: { list: ['planning', 'in-progress', 'completed'] },
    }),
    defineField({
      name: 'services',
      title: 'Services in this project',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'heroImage', type: 'image', title: 'Hero image' }),
    defineField({ name: 'gallery', type: 'array', of: [{ type: 'image' }] }),
    defineField({ name: 'body', type: 'array', of: [{ type: 'block' }] }),
  ],
});
