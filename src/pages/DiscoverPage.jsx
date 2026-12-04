import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { DiscoverSection } from '@/components/sections/home/DiscoverSection';
import { GallerySection } from '@/components/sections/home/GallerySection';
import { SEO_PAGES } from '@/data/seoMetadata';

export function DiscoverPage() {
  return (
    <>
      <SeoHead {...SEO_PAGES.discover} />
      <PageIntro
        breadcrumb="Discover"
        eyebrow="Brahmani–Baitarani Estuary"
        title="The Living"
        titleAccent="Mangrove Delta."
        description="Spanning 672 sq km across Odisha’s Kendrapara coast, Bhitarkanika is shaped by twice-daily brackish tides, over 60 mangrove species, and ancient estuarine waterways."
        image={{
          basePath: '/images/optimized/hero-mangrove-creek',
          alt: 'Sunlit winding tidal creek framed by mangrove forest in Bhitarkanika National Park',
          width: 1376,
          height: 768,
        }}
        actions={
          <Button to="/experiences" variant="forest" size="md">
            <span>Nature Experiences</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />
      <DiscoverSection />

      <section aria-labelledby="discover-highlights-heading" className="bg-forest py-20 sm:py-28 text-white">
        <Container>
          <h2 id="discover-highlights-heading" className="sr-only">
            Key Ecological Highlights of Bhitarkanika
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-white/15 pt-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Flora Diversity
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium">60+ Mangrove Species</h3>
              <p className="mt-3 text-sm leading-[1.8] text-cream/80">
                Led by Sundari (Heritiera fomes), Guan, Bani, and Hental palms, the forest anchors
                coastal silt and acts as a natural shield against Bay of Bengal cyclones.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Tidal Geography
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium">Three Converging Rivers</h3>
              <p className="mt-3 text-sm leading-[1.8] text-cream/80">
                Freshwater from the Brahmani, Baitarani, and Dhamra mixes with saline sea tides
                to nourish brackish mudflats and submerged root nurseries.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Global Recognition
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium">Ramsar Site No. 1205</h3>
              <p className="mt-3 text-sm leading-[1.8] text-cream/80">
                Designated in 2002 as a Wetland of International Importance for its unmatched
                mangrove genetics and estuarine crocodile conservation success.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <GallerySection />
    </>
  );
}
