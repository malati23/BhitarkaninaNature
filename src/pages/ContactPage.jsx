import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/seo/SeoHead';
import { HOMESTAY_PROMO_DATA } from '@/data/conservationAndStayData';
import { SEO_PAGES } from '@/data/seoMetadata';

const WEB3FORMS_ACCESS_KEY = 'ba90daef-cf77-4334-87f2-48a642478484';
const WHATSAPP_NUMBER = '+917749900728';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    roomType: 'VIP Suite',
    checkIn: '',
    checkOut: '',
    guests: '2',
    gate: 'Khola Entry Gate',
    season: 'October – March',
    message: '',
  });
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
      };

  const { hash } = useLocation();

  const { search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (new URLSearchParams(search).get('submitted') === 'true') {
      setSubmitted(true);
    }
  }, [search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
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
          subject: `New Enquiry from ${formState.name} — Bhitarkanika Nature Resort`,
          from_name: formState.name,
          name: formState.name,
          email: formState.email,
          phone: formState.phone || 'Not provided',
          roomType: formState.roomType,
          checkIn: formState.checkIn || 'Not specified',
          checkOut: formState.checkOut || 'Not specified',
          guests: formState.guests,
          gate: formState.gate,
          season: formState.season,
          message: formState.message,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send enquiry. Please try again.');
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
      '*New Enquiry — Bhitarkanika Nature Resort*',
      `Name: ${formState.name || '-'}`,
      `Email: ${formState.email || '-'}`,
      `Phone: ${formState.phone || '-'}`,
      `Room Preference: ${formState.roomType}`,
      `Check-In: ${formState.checkIn || '-'}`,
      `Check-Out: ${formState.checkOut || '-'}`,
      `Guests: ${formState.guests}`,
      `Entry Gate: ${formState.gate}`,
      `Travel Window: ${formState.season}`,
      `Message: ${formState.message || '-'}`,
    ];
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SeoHead {...SEO_PAGES.contact} />

      <PageIntro
        breadcrumb="Contact"
        eyebrow="Sanctuary Visitor Desk"
        title="Contact &"
        titleAccent="Visitor Info."
        description="Reach out for Bhitarkanika National Park route guidance, Khola and Gupti entry gate logistics, seasonal closure advisories, and verified local stay contacts near Dangamala."
        image={{
          basePath: '/images/optimized/hero-i-love-bhitarkanika',
          alt: 'I Love Bhitarkanika sanctuary gateway sign surrounded by palms in Kendrapara',
          width: 1600,
          height: 900,
        }}
        captionLeft="Khola · Gupti · Dangamala"
        captionRight="Kendrapara, Odisha"
      />

      {/* Section 1: About Bhitarkanika & Visitor Logistics + Enquiry Form */}
      <section className="bg-cream py-20 sm:py-28 text-forest-dark">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: About Bhitarkanika & Sanctuary Logistics */}
            <motion.div {...reveal(0)} className="lg:col-span-5 space-y-8">
              <div>
                <p className="eyebrow-editorial text-olive mb-3">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  <span>About Bhitarkanika &amp; Gates</span>
                </p>
                <h2 className="font-serif text-display-md font-medium text-forest-dark">
                  Sanctuary Overview &amp; Entry Info
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-[1.8] text-forest-dark/80">
                  Located in Odisha’s Kendrapara district where the Brahmani, Baitarani, and Dhamra
                  rivers meet the Bay of Bengal, Bhitarkanika encompasses a 145 sq km National Park
                  core within a 672 sq km Wildlife Sanctuary and Ramsar Wetland (Site No. 1205).
                </p>
              </div>

              <div className="space-y-6 border-t border-forest/15 pt-6 text-sm leading-relaxed">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Primary Forest Entry Gates</p>
                    <p className="mt-1 text-forest-dark/75">
                      Khola Gate &amp; Gupti Jetty (via Rajnagar), Kendrapara District, Odisha.
                      Reaching from Bhubaneswar Airport (~160 km), Bhadrak (~70 km via Chandbali),
                      or Cuttack (~130 km).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Resort Address</p>
                    <p className="mt-1 text-forest-dark/75">
                      Bankual, Dangamala, Kendrapara, Odisha 754248
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Official Email</p>
                    <p className="mt-1 text-forest-dark/75">
                      <a
                        href="mailto:Bhitarkanikanatureresort@gmail.com"
                        className="hover:text-forest underline underline-offset-4"
                      >
                        Bhitarkanikanatureresort@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Permits &amp; Boat Safaris</p>
                    <p className="mt-1 text-forest-dark/75">
                      Daylight sanctuary entry only. Forest Department permits and registered river
                      boats are issued at Khola and Gupti checkpoints upon valid photo ID.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Calendar className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Seasons &amp; Annual Closures</p>
                    <p className="mt-1 text-forest-dark/75">
                      Best season runs October to March. Closed annually from May 1 to July 31 for
                      crocodile breeding, plus short January wildlife census windows.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Route & Advisory Enquiry Form */}
            <motion.div
              id="enquiry-form"
              {...reveal(0.08)}
              className="lg:col-span-7 bg-white border border-forest/15 p-8 sm:p-10 scroll-mt-28"
            >
              {submitted && (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="h-10 w-10 text-forest mx-auto" aria-hidden="true" />
                  <h3 className="font-serif text-3xl font-medium text-forest-dark">
                    Enquiry Logged
                  </h3>
                  <p className="max-w-md mx-auto text-sm leading-relaxed text-forest-dark/75">
                    Thank you, {formState.name || 'Traveler'}. For immediate stay reservations or
                    logistics near Dangamala, you can also reach Bhitarkanika Nature Resort directly
                    on{' '}
                    <a
                      href="tel:+919937979028"
                      className="font-semibold text-forest underline underline-offset-4"
                    >
                      +91-9937979028
                    </a>
                    .
                  </p>
                  <div className="pt-4">
                    <Button variant="outlineDark" size="sm" onClick={() => setSubmitted(false)}>
                      Send Another Enquiry
                    </Button>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className={submitted ? 'hidden' : 'space-y-6'}
              >
                  <div>
                    <h3 className="font-serif text-3xl font-medium text-forest-dark">
                      Send a Sanctuary Enquiry
                    </h3>
                    <p className="mt-2 text-sm text-forest-dark/70">
                      Share your preferred entry gate and travel season for Bhitarkanika route and
                      visitor planning guidance.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-gate"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Preferred Entry Gate
                      </label>
                      <select
                        id="contact-gate"
                        name="gate"
                        value={formState.gate}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      >
                        <option>Khola Entry Gate</option>
                        <option>Gupti Jetty Gate</option>
                        <option>Chandbali Route</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-season"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Travel Window
                      </label>
                      <select
                        id="contact-season"
                        name="season"
                        value={formState.season}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      >
                        <option>October – March (Peak Season)</option>
                        <option>August – October (Bagagahana Heronry)</option>
                        <option>April (Early Summer Safari)</option>
                      </select>
                    </div>
                  </div>

                  {/* Homestay Room Booking Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-room"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Homestay Room Preference
                      </label>
                      <select
                        id="contact-room"
                        name="roomType"
                        value={formState.roomType}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      >
                        <option value="VIP Suite">VIP Suite (₹3,500 / night)</option>
                        <option value="AC Room">AC Room (₹2,200 / night)</option>
                        <option value="Non-AC Room">Non-AC Room (₹1,500 / night)</option>
                        <option value="Day Visit Only">No Room Needed (Day Visit Only)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="contact-checkin"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Check-In Date
                      </label>
                      <input
                        id="contact-checkin"
                        name="checkIn"
                        type="date"
                        value={formState.checkIn}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-checkout"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Check-Out Date
                      </label>
                      <input
                        id="contact-checkout"
                        name="checkOut"
                        type="date"
                        value={formState.checkOut}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-guests"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Guests
                      </label>
                      <select
                        id="contact-guests"
                        name="guests"
                        value={formState.guests}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5+">5+ Guests (Group)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                    >
                      Your Questions
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Ask about creek boat timings, wildlife zones, or connectivity from Bhubaneswar / Bhadrak..."
                      className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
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
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Google Map — Location & Directions */}
      <section className="py-16 md:py-24 bg-cream-light border-t border-olive/15">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-olive">
                Sanctuary Location
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-forest-dark">
                Find Us in Bhitarkanika
              </h2>
              <p className="mt-2 text-sm text-forest-dark/75 max-w-xl">
                Bankual, Dangamala · Rajnagar, Kendrapara, Odisha 754248 — minutes from the
                Bhitarkanika National Park entry gate and boat safari jetty.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bhitarkanika+Mangroves+Home+Stay+Bankual+Dangamala+Odisha+754248"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start sm:self-auto border border-forest-dark/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark transition-colors hover:bg-forest-dark hover:text-cream"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden border border-olive/20 bg-white shadow-sm">
            <iframe
              title="Bhitarkanika Mangroves Home Stay Location Map"
              src="https://maps.google.com/maps?q=Bhitarkanika%20Mangroves%20Home%20Stay,%20Bankual,%20Dangamal,%20Odisha%20754248&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-[340px] sm:h-[420px] lg:h-[460px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Container>
      </section>
    </>
  );
}
