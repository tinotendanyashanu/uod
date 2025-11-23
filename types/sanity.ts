export type SiteSettings = {
  studioName?: string;
  tagline?: string;
  heroHeadline?: string;
  heroSubheading?: string;
  services?: string[];
  testimonials?: Array<{
    quote?: string;
    name?: string;
    location?: string;
  }>;
  contactEmail?: string;
  phone?: string;
  address?: string;
};

export type SanityProject = {
  _id: string;
  title?: string;
  summary?: string;
  featured?: boolean;
  slug?: string;
  location?: string;
  year?: string;
  status?: string;
  heroImage?: {
    asset?: {
      _ref?: string;
      _type?: string;
    };
    alt?: string;
  };
};

export type SanityProjectDetail = SanityProject & {
  gallery?: Array<{
    asset?: {
      _ref?: string;
      _type?: string;
    };
    alt?: string;
  }>;
  body?: Array<Record<string, unknown>>;
};

export type SanityPost = {
  _id: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  coverImage?: {
    asset?: {
      _ref?: string;
      _type?: string;
    };
    alt?: string;
  };
  publishedAt?: string;
};

export type SanityPostDetail = SanityPost & {
  body?: Array<Record<string, unknown>>;
};
