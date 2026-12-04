import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/seo/SeoHead';
import { HOMESTAY_PROMO_DATA } from '@/data/conservationAndStayData';
import { HOMESTAY_AMENITIES, HOMESTAY_ROOMS } from '@/data/homestayData';
import { SEO_PAGES } from '@/data/seoMetadata';

export function HomestayPage() {
  const prefersReducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState({
    roomType: 'VIP Suite',
    checkIn: '',
    checkOut: '',
    guests: '2',
    rooms: '1',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const handleSelectRoom = (roomName) => {
    setBooking((prev) => ({ ...prev, roomType: roomName }));
    setSubmitted(false);
    const el = document.getElementById('room-booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBooking((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead {...SEO_PAGES.homestay} />

      <PageIntro
        breadcrumb="Homestay"
        eyebrow="Forest-Side Stay · Bankual, Dangamal"
        title="Bhitarkanika"
        titleAccent="Mangroves Home Stay."
        description="Stay minutes from Bhitarkanika’s river jetties and Dangamal sanctuary core. Choose from our VIP Suite, AC Rooms, or Non-AC Rooms with home-cooked Odia meals and safari assistance."
        image={{
          basePath: '/images/optimized/gallery-courtyard-garden',
          alt: 'Palm-lined garden courtyard and veranda at Bhitarkanika Mangroves Home Stay',
          width: 1280,
          height: 960,
        }}
        captionLeft="Bankual, Dangamal · Rajnagar"
        captionRight="1 VIP · 3 AC · 5 Non-AC"
        actions={
          <Button
            href="#room-booking-form"
            variant="forest"
            size="md"
          >
            <span>Request Room Booking</span>
          </Button>
        }
      />

      {/* Room Categories */}
      <section aria-labelledby="rooms-heading" className="bg-cream py-20 sm:py-28 text-forest-dark">
        <Container>
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="rooms-heading"
              eyebrow="Accommodations"
              title="Choose Your Sanctuary Stay."
              subtitle="Nine comfortable rooms nestled beside the Dangamal forest corridor — designed for families, couples, and wildlife travelers."
              className="mb-12 sm:mb-16"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {HOMESTAY_ROOMS.map((room, idx) => (
              <motion.article
                key={room.id}
                {...reveal(0.05 * idx)}
                className="group bg-white border border-forest/15 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-forest-dark">
                    <OptimizedImage
                      basePath={room.image.basePath}
                      alt={room.image.alt}
                      sizes="(min-width: 768px) 32vw, 100vw"
                      width={room.image.width}
                      height={room.image.height}
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                      <span>{room.idealFor}</span>
                      <span className="text-gold-dark">{room.inventory}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                      {room.name}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.8] text-forest-dark/75">
                      {room.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-forest/10 pt-4 text-xs text-forest-dark/80">
                      {room.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <span className="h-1 w-1 bg-gold-dark shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2">
                  <Button
                    variant="forest"
                    size="md"
                    className="w-full"
                    onClick={() => handleSelectRoom(room.name)}
                  >
                    <span>Select {room.name}</span>
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Booking Request Form + Amenities & Direct Contact */}
      <section
        id="room-booking-form"
        aria-labelledby="booking-form-heading"
        className="bg-white py-20 sm:py-28 text-forest-dark border-t border-forest/10 scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Booking Form */}
            <motion.div
              {...reveal(0)}
              className="lg:col-span-7 bg-cream border border-forest/15 p-8 sm:p-10"
            >
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="h-10 w-10 text-forest mx-auto" aria-hidden="true" />
                  <h2 className="font-serif text-3xl font-medium text-forest-dark">
                    Booking Request Prepared
                  </h2>
                  <p className="max-w-md mx-auto text-sm leading-relaxed text-forest-dark/80">
                    Thank you, {booking.name}. Your request for{' '}
                    <strong>
                      {booking.rooms} × {booking.roomType}
                    </strong>{' '}
                    ({booking.guests} guests) is ready. For instant confirmation, please call{' '}
                    <a
                      href="tel:+918328898151"
                      className="font-semibold text-forest underline underline-offset-4"
                    >
                      +91-8328898151
                    </a>{' '}
                    or visit the official website.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <a
                      href={HOMESTAY_PROMO_DATA.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-forest-dark"
                    >
                      <span>Confirm on Official Site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Button variant="outlineDark" size="sm" onClick={() => setSubmitted(false)}>
                      Edit Request
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="eyebrow-editorial text-olive mb-3">
                      <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                      <span>Room Reservation Enquiry</span>
                    </p>
                    <h2
                      id="booking-form-heading"
                      className="font-serif text-3xl font-medium text-forest-dark"
                    >
                      Book Your Stay at Dangamal
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-room"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Room Type
                      </label>
                      <select
                        id="booking-room"
                        name="roomType"
                        value={booking.roomType}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-white px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      >
                        <option>VIP Suite</option>
                        <option>AC Room</option>
                        <option>Non-AC Room</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="booking-rooms"
                          className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                        >
                          Rooms
                        </label>
                        <select
                          id="booking-rooms"
                          name="rooms"
                          value={booking.rooms}
                          onChange={handleChange}
                          className="w-full border border-forest/20 bg-white px-3 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                        >
                          <option value="1">1 Room</option>
                          <option value="2">2 Rooms</option>
                          <option value="3">3 Rooms</option>
                          <option value="4">4+ Rooms</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-guests"
                          className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                        >
                          <Users className="inline h-3.5 w-3.5 mr-1" aria-hidden="true" />
                          Guests
                        </label>
                        <select
                          id="booking-guests"
                          name="guests"
                          value={booking.guests}
                          onChange={handleChange}
                          className="w-full border border-forest/20 bg-white px-3 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="6">5+ Guests</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-checkin"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        <Calendar className="inline h-3.5 w-3.5 mr-1" aria-hidden="true" />
                        Check-In Date
                      </label>
                      <input
                        id="booking-checkin"
                        name="checkIn"
                        type="date"
                        required
                        value={booking.checkIn}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-white px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-checkout"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        <Calendar className="inline h-3.5 w-3.5 mr-1" aria-hidden="true" />
                        Check-Out Date
                      </label>
                      <input
                        id="booking-checkout"
                        name="checkOut"
                        type="date"
                        required
                        value={booking.checkOut}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-white px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        required
                        value={booking.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full border border-forest/20 bg-white px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        value={booking.phone}
                        onChange={handleChange}
                        placeholder="+91..."
                        className="w-full border border-forest/20 bg-white px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        required
                        value={booking.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full border border-forest/20 bg-white px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                    >
                      Safari or Meal Preferences (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={3}
                      value={booking.notes}
                      onChange={handleChange}
                      placeholder="Boat safari arrangement, Khola/Gupti pickup, or dietary notes..."
                      className="w-full border border-forest/20 bg-white px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="forest" size="lg">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Booking Request</span>
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Right Sidebar: Direct Contact & Verified Amenities */}
            <motion.aside {...reveal(0.08)} className="lg:col-span-5 space-y-6">
              <div className="bg-forest text-white p-8 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Direct Reservation Desk
                </p>
                <h3 className="font-serif text-3xl font-medium">
                  Bhitarkanika Mangroves Home Stay
                </h3>

                <div className="space-y-3.5 text-sm text-cream/90 pt-2">
                  <p className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>Bankual, Dangamal, Rajnagar, Kendrapara, Odisha - 754248, India</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span className="flex flex-wrap gap-x-3 gap-y-1">
                      <a href="tel:+918328898151" className="hover:text-gold-light">
                        +91-8328898151
                      </a>
                      <a href="tel:+919937954728" className="hover:text-gold-light">
                        +91-9937954728
                      </a>
                      <a href="tel:+916371688614" className="hover:text-gold-light">
                        +91-6371688614
                      </a>
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <a
                      href="mailto:bhitarkanikamangroveshomestay@gmail.com"
                      className="break-all hover:text-gold-light"
                    >
                      bhitarkanikamangroveshomestay@gmail.com
                    </a>
                  </p>
                </div>

                <div className="pt-3">
                  <a
                    href={HOMESTAY_PROMO_DATA.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark transition-colors hover:bg-gold-light"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="bg-cream border border-forest/15 p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-olive mb-4">
                  Included Facilities
                </p>
                <ul className="space-y-3 text-sm text-forest-dark/85">
                  {HOMESTAY_AMENITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 bg-gold-dark shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </div>
        </Container>
      </section>
    </>
  );
}
