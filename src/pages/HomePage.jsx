import { SeoHead } from '@/components/seo/SeoHead';
import { HeroSection } from '@/components/sections/home/HeroSection';
import { DiscoverSection } from '@/components/sections/home/DiscoverSection';
import { NatureExperiencesSection } from '@/components/sections/home/NatureExperiencesSection';
import { ConservationSection } from '@/components/sections/home/ConservationSection';
import { TravelGuideSection } from '@/components/sections/home/TravelGuideSection';
import { HomestayPromoSection } from '@/components/sections/home/HomestayPromoSection';
import { SEO_PAGES } from '@/data/seoMetadata';

export function HomePage() {
  return (
    <>
      <SeoHead {...SEO_PAGES.home} />
      <HeroSection />
      <DiscoverSection />
      <NatureExperiencesSection />
      <ConservationSection />
      <TravelGuideSection />
      <HomestayPromoSection />
    </>
  );
}
