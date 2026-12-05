import { SeoHead } from '@/components/seo/SeoHead';
import { HeroSection } from '@/components/sections/home/HeroSection';
import { DiscoverSection } from '@/components/sections/home/DiscoverSection';
import { ResortIntroSection } from '@/components/sections/home/ResortIntroSection';
import { ResortShowcaseSection } from '@/components/sections/home/ResortShowcaseSection';
import { NatureExperiencesSection } from '@/components/sections/home/NatureExperiencesSection';
import { FacilitiesSection } from '@/components/sections/home/FacilitiesSection';
import { TravelGuideSection } from '@/components/sections/home/TravelGuideSection';
import { LocationMapSection } from '@/components/sections/home/LocationMapSection';
import { SEO_PAGES } from '@/data/seoMetadata';

export function HomePage() {
  return (
    <>
      <SeoHead {...SEO_PAGES.home} />
      <HeroSection />
      <DiscoverSection />
      <ResortIntroSection />
      <ResortShowcaseSection />
      <NatureExperiencesSection />
      <FacilitiesSection />
      <TravelGuideSection />
      <LocationMapSection />
    </>
  );
}
