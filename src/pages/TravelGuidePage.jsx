import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { TravelGuideSection } from '@/components/sections/home/TravelGuideSection';
import { PlacesSection } from '@/components/sections/home/PlacesSection';
import { SEO_PAGES } from '@/data/seoMetadata';

export function TravelGuidePage() {
  return (
    <>
      <SeoHead {...SEO_PAGES.travelGuide} />
      <PageIntro
        breadcrumb="Travel Guide"
        eyebrow="Permits, Routes & Seasons"
        title="Plan Your"
        titleAccent="Sanctuary Visit."
        description="Everything you need for a respectful journey into Bhitarkanika — October–March peak season, May–July breeding closure, Bhubaneswar/Bhadrak routes, and Khola & Gupti gate permits."
        image={{
          basePath: '/images/optimized/exp-canopy-trail',
          alt: 'Wooden mangrove canopy boardwalk inside Dangmal zone of Bhitarkanika',
          width: 1376,
          height: 768,
        }}
        captionLeft="Open Oct – Apr · Closed May 1 – Jul 31"
        captionRight="7:00 AM – 5:00 PM"
        actions={
          <Button to="/contact" variant="forest" size="md">
            <span>Visitor Desk Enquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />
      <TravelGuideSection />
      <PlacesSection />
    </>
  );
}
