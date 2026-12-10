import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Maximize2,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { HOMESTAY_ROOMS } from '@/data/homestayData';

const ROOM_FACILITIES = [
  'Air-conditioning',
  'Wi-Fi Access',
  'King Size Bed',
  'Complimentary Bottled Water',
  'Television (43-inch)',
  'Tea & Coffee Maker',
  'Minibar',
  'Bathrobe and Bath Slippers',
  'Wardrobe',
  '24-hour Room Service',
  'Toiletries',
  'In-room Safe',
  'Laundry Service (On Request)',
  'Hair Dryer',
];

export function RoomDetailPage() {
  const { roomId } = useParams();
  const room = HOMESTAY_ROOMS.find((item) => item.id === roomId) || HOMESTAY_ROOMS[0];

  const gallerySlides =
    room.id === 'ac-room'
      ? [
          room.image,
          {
            basePath: '/images/optimized/room-ac-view',
            alt: 'AC Room interior with split air conditioner, double bed, and en-suite bathroom',
            width: 1024,
            height: 768,
          },
        ]
      : room.id === 'vip-suite'
      ? [
          room.image,
          {
            basePath: '/images/optimized/room-ac-twin',
            alt: 'VIP Suite with twin double beds, TV, and wall fans at Bhitarkanika Nature Resort',
            width: 1024,
            height: 877,
          },
          {
            type: 'video',
            src: '/videos/room-ac-tour.mp4',
            alt: 'VIP Suite video tour at Bhitarkanika Nature Resort',
          },
        ]
      : [
          room.image,
          {
            basePath: '/images/optimized/gallery-room-yellow',
            alt: `${room.name} bright bedroom interior at Bhitarkanika Nature Resort`,
            width: 1024,
            height: 877,
          },
          {
            basePath: '/images/optimized/gallery-veranda-walkway',
            alt: `${room.name} cottage veranda and garden walkway`,
            width: 1024,
            height: 768,
          },
        ];

  const [slideIndex, setSlideIndex] = useState(0);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % gallerySlides.length);
  };

  const featureRows = [
    { icon: Maximize2, text: `${room.inventory}` },
    { icon: BedDouble, text: 'King size bed with crisp linens' },
    { icon: Users, text: `Ideal for: ${room.idealFor}` },
    { icon: Clock, text: 'Check-in: 10:30 AM · Check-out: 9:00 AM' },
    { icon: MapPin, text: 'Bankual, Dangamala · Rajnagar, Kendrapara' },
    { icon: Phone, text: 'Direct Booking: +91 7749900728' },
    ...room.features.map((feat) => ({ icon: Sparkles, text: feat })),
  ];

  const currentSlide = gallerySlides[slideIndex];

  return (
    <>
      <SeoHead
        title={`${room.name} | Rooms & Villas — Bhitarkanika Nature Resort`}
        description={room.description}
      />

      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-cream text-forest-dark">
        <Container>
          <div className="mb-8">
            <Link
              to="/homestay"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-olive hover:text-forest-dark transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Rooms &amp; Villas</span>
            </Link>
          </div>

          {/* Swosti-style 2-Column Layout: Left Photo Slider + Right FEATURES Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Room Photo & Video Slider */}
            <div className="lg:col-span-7 relative overflow-hidden bg-forest-dark border border-olive/20 aspect-[4/3]">
              {currentSlide.type === 'video' ? (
                <video
                  src={currentSlide.src}
                  controls
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <OptimizedImage
                  basePath={currentSlide.basePath}
                  alt={currentSlide.alt}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  width={currentSlide.width}
                  height={currentSlide.height}
                  className="h-full w-full object-cover transition-opacity duration-500"
                />
              )}

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous room photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center bg-white/85 text-forest-dark shadow transition-colors hover:bg-gold hover:text-forest-dark"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next room photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center bg-white/85 text-forest-dark shadow transition-colors hover:bg-gold hover:text-forest-dark"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="absolute bottom-4 inset-x-0 z-10 flex justify-center gap-2">
                {gallerySlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View photo ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIndex ? 'w-7 bg-gold' : 'w-2 bg-white/70 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: FEATURES Table */}
            <div className="lg:col-span-5 bg-white border border-olive/20 p-6 sm:p-8 shadow-sm">
              <h2 className="text-center font-serif text-xl sm:text-2xl font-medium uppercase tracking-[0.14em] text-forest-dark mb-6">
                Features
              </h2>

              <div className="border border-olive/20 divide-y divide-olive/20">
                {featureRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.text} className="flex items-stretch">
                      <div className="flex w-12 shrink-0 items-center justify-center border-r border-olive/20 py-3 text-olive">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="flex flex-1 items-center px-4 py-3 text-sm text-forest-dark/85">
                        {row.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  to={`/homestay?room=${encodeURIComponent(room.name)}#room-booking-form`}
                  variant="forest"
                  className="w-full justify-center"
                >
                  Book This Room
                </Button>
                <Button to="/homestay" variant="outlineDark" className="w-full justify-center">
                  All Rooms
                </Button>
              </div>
            </div>
          </div>

          {/* Room Facilities Section */}
          <div className="mt-16 sm:mt-20 bg-white border border-olive/20 p-8 sm:p-12">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-olive">
                In-Room Comforts
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium uppercase tracking-[0.06em] text-forest-dark">
                Room Facilities
              </h3>
              <div className="mx-auto mt-3 h-px w-14 bg-gold" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {ROOM_FACILITIES.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-3 border-b border-olive/10 pb-3 text-sm text-forest-dark/85"
                >
                  <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
