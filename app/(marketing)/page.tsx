import { Hero } from '@/components/home/hero';
import { ServicesStrip } from '@/components/home/services-strip';
import { FeaturedProjects } from '@/components/home/featured-projects';
import { ProcessTimeline } from '@/components/home/process-timeline';
import { TestimonialsStrip } from '@/components/home/testimonials-strip';
import { getFeaturedProjects, getSiteSettings } from '@/lib/sanity';

export const revalidate = 60;

export default async function HomePage() {
  const [siteSettings, featuredProjects] = await Promise.all([getSiteSettings(), getFeaturedProjects()]);

  const heroStats = featuredProjects?.length
    ? [
        { label: `${featuredProjects.length} curated case studies`, value: `${featuredProjects.length}`, description: 'Residential & boutique commercial' },
        { label: 'Client referrals drive 80%+', value: '80%', description: 'Long-term retainer relationships' },
        { label: '9/10 satisfaction', value: '9/10', description: 'Post-install surveys' },
      ]
    : undefined;

  const featured = featuredProjects?.[0]
    ? {
        title: featuredProjects[0].title,
        location: featuredProjects[0].location,
        year: featuredProjects[0].year,
        status: featuredProjects[0].status,
      }
    : undefined;

  return (
    <div className="bg-ink-950">
      <Hero
        eyebrow={siteSettings?.tagline}
        headline={siteSettings?.heroHeadline}
        subheading={siteSettings?.heroSubheading}
        stats={heroStats}
        featuredProject={featured}
      />
      <ServicesStrip services={siteSettings?.services} />
      <FeaturedProjects projects={featuredProjects ?? undefined} />
      <ProcessTimeline />
      <TestimonialsStrip testimonials={siteSettings?.testimonials} />
    </div>
  );
}
