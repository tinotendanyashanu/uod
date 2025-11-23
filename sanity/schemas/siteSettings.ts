import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'studioName', type: 'string', title: 'Studio name' }),
    defineField({ name: 'tagline', type: 'string', title: 'Hero eyebrow/tagline' }),
    defineField({ name: 'heroHeadline', type: 'string', title: 'Hero headline' }),
    defineField({ name: 'heroSubheading', type: 'text', rows: 3, title: 'Hero subheading' }),
    defineField({
      name: 'services',
      title: 'Services offered',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'quote', type: 'text', rows: 3 }),
            defineField({ name: 'name', type: 'string' }),
            defineField({ name: 'location', type: 'string' }),
          ],
        }),
      ],
    }),
    defineField({ name: 'contactEmail', type: 'string' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'address', type: 'string' }),
  ],
});
