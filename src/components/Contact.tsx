import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { SERVICE_OPTIONS, STUDIO_CONTACT } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface ContactProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  eventDate: string;
  service: string;
  details: string;
}

export function Contact({ selectedService, onServiceChange }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    email: '',
    eventDate: '',
    service: selectedService || SERVICE_OPTIONS[0],
    details: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === 'service') onServiceChange(value);
    if (error) setError(null);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello Finix Photography, I'd like to make a booking enquiry.`,
      form.fullName.trim() ? `Name: ${form.fullName.trim()}` : '',
      form.mobile.trim() ? `Phone: ${form.mobile.trim()}` : '',
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      form.eventDate ? `Preferred Date: ${form.eventDate}` : '',
      `Service: ${form.service}`,
      form.details.trim() ? `Details: ${form.details.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Please enter your full name so Akish knows who is reaching out.');
      return;
    }
    if (!form.mobile.trim() || form.mobile.replace(/\D/g, '').length < 8) {
      setError('Please provide a valid mobile number for booking confirmation.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({
      fullName: '',
      mobile: '',
      email: '',
      eventDate: '',
      service: selectedService || SERVICE_OPTIONS[0],
      details: '',
    });
  };

  const fieldWrap = 'relative';
  const inputClass =
    'peer w-full bg-[#0B0B0D]/60 border border-white/15 rounded-xl px-4 pt-6 pb-2.5 text-sm text-[#F5F5F7] placeholder-transparent outline-none transition-colors focus:border-[#D4AF37]';
  const labelClass =
    'pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#D4AF37] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#A6A29A] peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#D4AF37]';

  return (
    <section
      id="contact"
      className="relative bg-[#141418] py-24 md:py-32 px-6 md:px-10 overflow-hidden"
    >
      {/* Subtle warm radial backdrop accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] rounded-full bg-[#D4AF37]/[0.05] blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Editorial Lead */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] mb-3">
            Booking &amp; Enquiries
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F5F5F7] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Reserve Your Date With Finix
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#A6A29A] leading-relaxed">
            Whether you are planning a grand celebration, an intimate candid session, or a custom gift print, share a few details and we will reply promptly with availability and pricing.
          </p>

          <div className="mt-10 space-y-5 pt-8 border-t border-white/10">
            <div>
              <p className="text-xs text-[#A6A29A]">Direct Phone &amp; WhatsApp</p>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="mt-1 inline-flex items-center gap-2 font-display text-xl text-[#F5F5F7] hover:text-[#D4AF37] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-[#A6A29A]">Response Window</p>
              <p className="mt-1 text-sm text-[#F5F5F7]/85">
                Usually replies within a few hours via WhatsApp or call.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Glassmorphic Enquiry Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-5">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F5F5F7] font-semibold">
                  Enquiry Prepared
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#A6A29A] max-w-md leading-relaxed">
                  Thank you, <span className="text-[#F5F5F7]">{form.fullName}</span>. Your enquiry for{' '}
                  <span className="text-[#D4AF37]">{form.service}</span> is ready. Tap below to send it straight to Akish on WhatsApp for the fastest confirmation.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <MagneticButton
                    variant="gold"
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-3 text-sm text-[#A6A29A] hover:text-[#F5F5F7] transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className={fieldWrap}>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Full Name"
                      className={inputClass}
                    />
                    <label htmlFor="fullName" className={labelClass}>
                      Full Name *
                    </label>
                  </div>

                  <div className={fieldWrap}>
                    <input
                      id="mobile"
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      placeholder="Mobile Number"
                      className={`${inputClass} tabular-nums`}
                    />
                    <label htmlFor="mobile" className={labelClass}>
                      Mobile Number *
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className={fieldWrap}>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="Email"
                      className={inputClass}
                    />
                    <label htmlFor="email" className={labelClass}>
                      Email Address
                    </label>
                  </div>

                  <div className={fieldWrap}>
                    <input
                      id="eventDate"
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => updateField('eventDate', e.target.value)}
                      placeholder="Event Date"
                      className={`${inputClass} tabular-nums`}
                    />
                    <label
                      htmlFor="eventDate"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#D4AF37]"
                    >
                      Event Date
                    </label>
                  </div>
                </div>

                <div className={fieldWrap}>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => updateField('service', e.target.value)}
                    className="w-full bg-[#0B0B0D]/60 border border-white/15 rounded-xl px-4 pt-6 pb-2.5 text-sm text-[#F5F5F7] outline-none transition-colors focus:border-[#D4AF37]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-[#141418] text-[#F5F5F7]"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                  <label
                    htmlFor="service"
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#D4AF37]"
                  >
                    Select Service
                  </label>
                </div>

                <div className={fieldWrap}>
                  <textarea
                    id="details"
                    rows={4}
                    value={form.details}
                    onChange={(e) => updateField('details', e.target.value)}
                    placeholder="Project Details"
                    className={`${inputClass} resize-none`}
                  />
                  <label htmlFor="details" className={labelClass}>
                    Project Details (venue, print size, ideas)
                  </label>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="flex items-center gap-2 text-xs sm:text-sm text-amber-300 bg-amber-500/10 border border-amber-400/25 rounded-xl px-4 py-3"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <MagneticButton type="submit" variant="gold" className="w-full sm:w-auto">
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry</span>
                  </MagneticButton>

                  <MagneticButton
                    variant="outline"
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
