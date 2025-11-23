import { createClient } from '@sanity/client';
import { cache } from 'react';
import { groq } from 'next-sanity';

import type {
  SanityPost,
  SanityPostDetail,
  SanityProject,
  SanityProjectDetail,
  SiteSettings,
} from '@/types/sanity';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export const sanityClient = projectId && dataset
  ? createClient({ projectId, dataset, apiVersion: '2023-10-25', useCdn: true })
  : null;

async function runSanityQuery<T>(query: string, params: Record<string, unknown> = {}) {
  if (!sanityClient) {
    return null;
  }

  return sanityClient.fetch<T>(query, params);
}

const projectFields = `
  _id,
  title,
  summary,
  featured,
  status,
  location,
  year,
  "slug": slug.current,
  heroImage
`;

const postFields = `
  _id,
  title,
  excerpt,
  "slug": slug.current,
  coverImage,
  publishedAt
`;

const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  studioName,
  tagline,
  heroHeadline,
  heroSubheading,
  services,
  testimonials,
  contactEmail,
  phone,
  address
}`;

const featuredProjectsQuery = groq`*[_type == "project" && featured == true] | order(coalesce(_updatedAt, _createdAt) desc)[0...4]{${projectFields}}`;
const allProjectsQuery = groq`*[_type == "project"] | order(coalesce(_updatedAt, _createdAt) desc){${projectFields}}`;
const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0]{${projectFields}, gallery, body}`;

const latestPostsQuery = groq`*[_type == "post"] | order(publishedAt desc)[0...4]{${postFields}}`;
const postsQuery = groq`*[_type == "post"] | order(publishedAt desc){${postFields}}`;
const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]{${postFields}, body}`;

export const getSiteSettings = cache(async (): Promise<SiteSettings | null> => {
  const data = await runSanityQuery<SiteSettings>(siteSettingsQuery);
  return data ?? null;
});

export const getFeaturedProjects = cache(async (): Promise<SanityProject[] | null> => {
  const data = await runSanityQuery<SanityProject[]>(featuredProjectsQuery);
  return data ?? null;
});

export const getAllProjects = cache(async (): Promise<SanityProject[] | null> => {
  const data = await runSanityQuery<SanityProject[]>(allProjectsQuery);
  return data ?? null;
});

export const getProjectBySlug = cache(async (slug: string): Promise<SanityProjectDetail | null> => {
  const data = await runSanityQuery<SanityProjectDetail>(projectBySlugQuery, { slug });
  return data ?? null;
});

export const getLatestPosts = cache(async (): Promise<SanityPost[] | null> => {
  const data = await runSanityQuery<SanityPost[]>(latestPostsQuery);
  return data ?? null;
});

export const getAllPosts = cache(async (): Promise<SanityPost[] | null> => {
  const data = await runSanityQuery<SanityPost[]>(postsQuery);
  return data ?? null;
});

export const getPostBySlug = cache(async (slug: string): Promise<SanityPostDetail | null> => {
  const data = await runSanityQuery<SanityPostDetail>(postBySlugQuery, { slug });
  return data ?? null;
});
