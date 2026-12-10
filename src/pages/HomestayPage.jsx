import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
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

const WEB3FORMS_ACCESS_KEY = 'ba90daef-cf77-4334-87f2-48a642478484';
const WHATSAPP_NUMBER = '+917749900728';

export function HomestayPage() {
  const prefersReducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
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

  const { search, hash } = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(search);
    const roomParam = params.get('room');
    if (roomParam) {
      setBooking((prev) => ({ ...prev, roomType: roomParam }));
    }
    if (hash === '#room-booking-form') {
      window.setTimeout(() => {
        const el = document.getElementById('room-booking-form');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  }, [search, hash]);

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
    window.setTimeout(() => {
      const checkInInput = document.getElementById('booking-checkin');
      if (checkInInput) {
        checkInInput.focus({ preventScroll: true });
      }
    }, 450);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBooking((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Room Booking Request (${booking.roomType}) from ${booking.name} — Bhitarkanika Nature Resort`,
          from_name: booking.name,
          roomType: booking.roomType,
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          guests: booking.guests,
          rooms: booking.rooms,
          name: booking.name,
          phone: booking.phone,
          email: booking.email,
          notes: booking.notes || 'None',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send booking request. Please try again.');
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send email right now. Please try WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  const handleWhatsAppSend = () => {
    const lines = [
      '*Room Booking Request — Bhitarkanika Nature Resort*',
      `Room Type: ${booking.roomType}`,
      `Check-In: ${booking.checkIn || '-'}`,
      `Check-Out: ${booking.checkOut || '-'}`,
      `Guests: ${booking.guests}`,
      `Rooms: ${booking.rooms}`,
      `Name: ${booking.name || '-'}`,
      `Phone: ${booking.phone || '-'}`,
      `Email: ${booking.email || '-'}`,
      `Notes: ${booking.notes || '-'}`,
    ];
    const url = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SeoHead {...SEO_PAGES.homestay} />

      {/* Room Categories */}
      <section
        aria-labelledby="rooms-heading"
        className="bg-cream pt-28 sm:pt-36 pb-20 sm:pb-28 text-forest-dark"
      >
        <Container>
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="rooms-heading"
              eyebrow="Accommodations"
              title="Choose Your Sanctuary Stay."
              subtitle="Nine comfortable rooms nestled beside the Dangamala forest corridor — designed for families, couples, and wildlife travelers."
              className="mb-12 sm:mb-16"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {HOMESTAY_ROOMS.map((room, idx) => (
              <motion.article
                key={room.id}
                {...reveal(0.05 * idx)}
                className="group bg-white border border-forest/15 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <Link
                    to={`/homestay/${room.id}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-forest-dark"
                  >
                    <OptimizedImage
                      basePath={room.image.basePath}
                      alt={room.image.alt}
                      sizes="(min-width: 768px) 32vw, 100vw"
                      width={room.image.width}
                      height={room.image.height}
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 border border-gold/35 rounded-xl"
                    />
                  </Link>

                  <div className="p-7">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                      <span>{room.idealFor}</span>
                      <span className="text-gold-dark">{room.inventory}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                      <Link
                        to={`/homestay/${room.id}`}
                        className="hover:text-olive transition-colors"
                      >
                        {room.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-[1.8] text-forest-dark/75">
                      {room.description}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2">
                  <Button
                    to={`/homestay/${room.id}`}
                    variant="forest"
                    size="md"
                    className="w-full"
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
                      href="tel:+917749900728"
                      className="font-semibold text-forest underline underline-offset-4"
                    >
                      +91-7749900728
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
                      Book Your Stay at Dangamala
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

                  {errorMsg && (
                    <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-2.5">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <Button type="submit" variant="forest" size="lg" disabled={sending}>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{sending ? 'Sending...' : 'Send via Email'}</span>
                    </Button>

                    <button
                      type="button"
                      onClick={handleWhatsAppSend}
                      className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#20bd5a]"
                    >
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>

                  <p className="text-xs text-forest-dark/70 pt-1">
                    By submitting, you agree to our{' '}
                    <Link
                      to="/cancellation-policy"
                      className="text-forest font-semibold underline underline-offset-4 hover:text-olive"
                    >
                      Cancellation &amp; Refund Policy
                    </Link>
                    .
                  </p>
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
                  Bhitarkanika Nature Resort
                </h3>

                <div className="space-y-3.5 text-sm text-cream/90 pt-2">
                  <p className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>Bankual, Dangamala, Kendrapara, Odisha 754248</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span className="flex flex-wrap gap-x-3 gap-y-1">
                      <a href="tel:+919937979028" className="hover:text-gold-light">
                        +91-9937979028
                      </a>
                      <a href="tel:+917749900728" className="hover:text-gold-light">
                        +91-7749900728
                      </a>
                    </span>
                  </p>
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
