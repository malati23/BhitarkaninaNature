import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { NatureExperiencesSection } from '@/components/sections/home/NatureExperiencesSection';
import { TravelGuideSection } from '@/components/sections/home/TravelGuideSection';
import { SEO_PAGES } from '@/data/seoMetadata';

export function ExperiencesPage() {
  return (
    <>
      <SeoHead {...SEO_PAGES.experiences} />
      <PageIntro
        breadcrumb="Experiences"
        eyebrow="Eco-Trails & Boat Safaris"
        title="Journey Into"
        titleAccent="Quiet Creeks."
        description="Drift aboard forest-approved wooden boats at 7:00 AM dawn mist or 2:00 PM low tide, walk elevated mangrove boardwalks at Dangmal, and witness Bagagahana’s heronry."
        image={{
          basePath: '/images/optimized/hero-boat-safari',
          alt: 'Wooden river boat Maa Dhamarai gliding along emerald Bhitarkanika creeks',
          width: 1000,
          height: 720,
        }}
        captionLeft="Morning & Afternoon Safaris"
        captionRight="Khola · Gupti · Dangmal"
        actions={
          <Button to="/travel-guide" variant="forest" size="md">
            <span>Permit & Gate Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />
      <NatureExperiencesSection />
      <TravelGuideSection />
    </>
  );
}
