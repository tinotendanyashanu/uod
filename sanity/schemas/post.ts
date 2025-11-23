import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'excerpt', type: 'text' }),
    defineField({ name: 'coverImage', type: 'image' }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
    defineField({ name: 'category', type: 'string', title: 'Category', description: 'e.g. Tips, Projects, Trends' }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Keywords that help group related posts',
    }),
    defineField({ name: 'body', type: 'array', of: [{ type: 'block' }] }),
  ],
});
