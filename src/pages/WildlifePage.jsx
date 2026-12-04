import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { WildlifeSection } from '@/components/sections/home/WildlifeSection';
import { TravelGuideSection } from '@/components/sections/home/TravelGuideSection';
import { SEO_PAGES } from '@/data/seoMetadata';

export function WildlifePage() {
  return (
    <>
      <SeoHead {...SEO_PAGES.wildlife} />
      <PageIntro
        breadcrumb="Wildlife"
        eyebrow="Fauna & Biodiversity"
        title="Sanctuary of"
        titleAccent="Estuarine Giants."
        description="Home to over 1,800 saltwater crocodiles, eight kingfisher species, spotted deer, water monitor lizards, and nearby Olive Ridley turtle nesting beaches."
        image={{
          basePath: '/images/optimized/hero-saltwater-crocodile',
          alt: 'Estuarine saltwater crocodile basking along a mangrove mudbank in Bhitarkanika',
          width: 1376,
          height: 768,
        }}
        captionLeft="Crocodylus porosus · Dangmal"
        captionRight="320+ Avian Species"
        actions={
          <Button to="/travel-guide" variant="forest" size="md">
            <span>Best Sighting Seasons</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />
      <WildlifeSection />
      <TravelGuideSection />
    </>
  );
}
