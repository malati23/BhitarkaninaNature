import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Calculator, CheckCircle2, Clock, Phone, Send, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SeoHead } from '@/components/seo/SeoHead';

const POLICY_TIERS = [
  {
    window: 'Within 6 Hours of Booking',
    deduction: '25% Cancellation Fee',
    refund: '75% Refundable',
    detail: 'Cancellations made within 6 hours after booking qualify for a 75% refund of the total booking amount.',
    badgeClass: 'bg-forest text-cream',
  },
  {
    window: 'Within 48 Hours of Check-In',
    deduction: '50% Cancellation Fee',
    refund: '50% Refundable',
    detail: 'Cancellations made within 48 hours prior to 10:30 AM check-in receive a 50% refund.',
    badgeClass: 'bg-gold text-forest-dark',
  },
  {
    window: 'Within 24 Hours of Check-In',
    deduction: '100% Cancellation Fee',
    refund: 'Non-Refundable',
    detail: 'No-shows or cancellations within 24 hours of 10:30 AM check-in are non-refundable.',
    badgeClass: 'bg-red-700 text-white',
  },
];

const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
const WHATSAPP_NUMBER = '919937979028';

export function CancellationPolicyPage() {
  const [amount, setAmount] = useState('3500');
  const [hoursBefore, setHoursBefore] = useState('72+');
  const [cancelForm, setCancelForm] = useState({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    reason: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCancelSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Cancellation Request from ${cancelForm.name} — Bhitarkanika Nature Resort`,
          from_name: cancelForm.name,
          ...cancelForm,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send cancellation request.');
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send email right now. Please try WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  const handleCancelWhatsApp = () => {
    const lines = [
      '*Booking Cancellation Request — Bhitarkanika Nature Resort*',
      `Name: ${cancelForm.name || '-'}`,
      `Phone: ${cancelForm.phone || '-'}`,
      `Email: ${cancelForm.email || '-'}`,
      `Check-In Date: ${cancelForm.checkIn || '-'}`,
      `Reason: ${cancelForm.reason || '-'}`,
    ];
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const numericAmount = Math.max(0, Number(amount) || 0);
  const deductionRate =
    hoursBefore === '72+' ? 0.25 : hoursBefore === '24-48' ? 0.5 : 1;
  const deductionAmount = Math.round(numericAmount * deductionRate);
  const refundAmount = Math.max(0, numericAmount - deductionAmount);

  return (
    <>
      <SeoHead
        title="Cancellation & Refund Policy | Bhitarkanika Nature Resort"
        description="Room booking cancellation and refund policy for Bhitarkanika Nature Resort in Bankual, Dangamala, Odisha."
      />

      <section className="bg-cream pt-28 sm:pt-36 pb-20 sm:pb-28 text-forest-dark">
        <Container>
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-olive">
              Booking Terms
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-forest-dark">
              Cancellation &amp; Refund Policy
            </h1>
            <div className="mx-auto mt-4 h-px w-16 bg-gold" aria-hidden="true" />
            <p className="mt-4 text-sm sm:text-base text-forest-dark/75 leading-relaxed">
              Standard check-in time is <strong>10:30 AM</strong> and check-out is{' '}
              <strong>9:00 AM</strong>. Refunds are calculated based on how many hours before
              check-in you submit your cancellation request.
            </p>
          </div>

          {/* 3-Tier Policy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {POLICY_TIERS.map((tier) => (
              <div
                key={tier.window}
                className="bg-white border border-olive/20 p-7 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${tier.badgeClass}`}
                  >
                    {tier.refund}
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-forest-dark">
                    {tier.window}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-olive">{tier.deduction}</p>
                  <p className="mt-3 text-sm leading-relaxed text-forest-dark/75">
                    {tier.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Refund Calculator + Direct Cancellation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white border border-olive/20 p-7 sm:p-9 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5">
                <Calculator className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-medium text-forest-dark">
                  Refund Calculator
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="calc-amount"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                  >
                    Total Booking Amount (₹)
                  </label>
                  <input
                    id="calc-amount"
                    type="number"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-window"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                  >
                    Cancellation Time Before Check-In (10:30 AM)
                  </label>
                  <select
                    id="calc-window"
                    value={hoursBefore}
                    onChange={(e) => setHoursBefore(e.target.value)}
                    className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                  >
                    <option value="72+">Within 6 hours of booking (25% cut)</option>
                    <option value="24-48">Within 48 hours of check-in (50% cut)</option>
                    <option value="<24">Within 24 hours of check-in (Non-refundable)</option>
                  </select>
                </div>

                <div className="border-t border-olive/15 pt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-cream-light p-4 border border-olive/15">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-olive font-semibold">
                      Cancellation Fee
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-forest-dark">
                      ₹{deductionAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="bg-forest-dark p-4 text-cream">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gold-light font-semibold">
                      Refundable Amount
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-white">
                      ₹{refundAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-forest-dark text-cream p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-gold" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-medium text-white">
                  How to Request a Cancellation
                </h2>
              </div>

              <ul className="space-y-3 text-sm text-cream/85 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Refunds are processed within 5–7 business days to your original payment method.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Date rescheduling is subject to room availability and seasonal tariff differences.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Please share your booking name, check-in date, and phone number when cancelling.
                  </span>
                </li>
              </ul>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919937979028"
                  className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark transition-colors hover:bg-gold-light"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call +91 9937979028</span>
                </a>
                <Button to="/contact" variant="outlineLight" size="md">
                  Contact / Email Desk
                </Button>
              </div>

              <p className="text-xs text-cream/65 pt-2">
                Looking to book a room?{' '}
                <Link to="/homestay" className="text-gold-light underline">
                  Return to Rooms &amp; Villas
                </Link>
              </p>
            </div>
          </div>

          {/* Cancellation Request Form */}
          <div className="mt-12 bg-white border border-olive/20 p-7 sm:p-10 shadow-sm max-w-3xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-forest-dark mb-2">
              Submit a Cancellation Request
            </h2>
            <p className="text-sm text-forest-dark/75 mb-6">
              Fill in your booking details below to request a cancellation via Email or WhatsApp.
            </p>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-forest mx-auto" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-forest-dark">
                  Cancellation Request Sent
                </h3>
                <p className="text-sm text-forest-dark/75">
                  Thank you, {cancelForm.name}. Our team will process your request shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCancelSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2">
                      Guest Name
                    </label>
                    <input
                      type="text"
                      required
                      value={cancelForm.name}
                      onChange={(e) => setCancelForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Your full name"
                      className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={cancelForm.phone}
                      onChange={(e) => setCancelForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={cancelForm.email}
                      onChange={(e) => setCancelForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2">
                      Check-In Date
                    </label>
                    <input
                      type="date"
                      required
                      value={cancelForm.checkIn}
                      onChange={(e) => setCancelForm((p) => ({ ...p, checkIn: e.target.value }))}
                      className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2">
                    Reason / Booking Notes
                  </label>
                  <textarea
                    rows={3}
                    value={cancelForm.reason}
                    onChange={(e) => setCancelForm((p) => ({ ...p, reason: e.target.value }))}
                    placeholder="Optional reason for cancellation..."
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
                    onClick={handleCancelWhatsApp}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#20bd5a]"
                  >
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
