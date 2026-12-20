import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, getFullAddress, SERVICES, SHOP_CONFIG } from '../data/tailorData';
import { LocationMap } from './LocationMap';

interface ContactProps {
  selectedService: string;
}

interface FormValues {
  name: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const cleanedPhone = values.phone.replace(/[\s\-()]/g, '');
  if (!cleanedPhone) {
    errors.phone = 'Please enter your phone number so we can reach you.';
  } else if (!/^\+?\d{7,15}$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!values.service) {
    errors.service = 'Please select the service you need.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your garment (at least 10 characters).';
  }

  return errors;
}

export function Contact({ selectedService }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    service: selectedService || SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [selectedService]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted({ ...values });
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues({
      name: '',
      phone: '',
      service: SERVICES[0].title,
      message: '',
    });
  };

  const enquiryWhatsAppText = submitted
    ? `Hello Arshath Tailor,\nName: ${submitted.name}\nPhone: ${submitted.phone}\nService: ${submitted.service}\nMessage: ${submitted.message}`
    : undefined;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAFAF8] text-[#141414] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl pb-12 border-b border-[#E2DFD7] reveal-section">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8B6A2C] mb-3">
            Contact Us
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-[#0A0A0A] text-balance"
          >
            Visit our shop or send an enquiry for your next fitting.
          </h2>
        </div>

        {/* Main Split Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Direct Info + WhatsApp + Google Map */}
          <div className="lg:col-span-6 space-y-8 reveal-section">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#8B6A2C]">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </div>
                <a
                  href={`tel:${SHOP_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                  className="block text-lg font-semibold text-[#0A0A0A] hover:text-[#8B6A2C] transition-colors tabular-nums"
                >
                  {SHOP_CONFIG.phoneDisplay}
                </a>
                <p className="text-xs text-[#5E5E5E]">Call directly for urgent alterations.</p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#8B6A2C]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Opening Hours</span>
                </div>
                <p className="text-sm font-semibold text-[#0A0A0A]">{SHOP_CONFIG.hours}</p>
                <p className="text-xs text-[#5E5E5E]">{SHOP_CONFIG.sundayHours}</p>
              </div>

              <div className="sm:col-span-2 space-y-1.5 pt-2 border-t border-[#E6E2D8]">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#8B6A2C]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Shop Address</span>
                </div>
                <p className="text-sm text-[#2A2A2A] leading-relaxed">
                  {getFullAddress()}
                </p>
              </div>
            </div>

            {/* Primary WhatsApp Button */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#0A0A0A] px-6 text-sm font-semibold text-white hover:bg-[#1E1D1A] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6A2C]"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A15B]" strokeWidth={2} />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`tel:${SHOP_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#CFCAC0] px-6 text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#8B6A2C]" />
                <span>Call Shop</span>
              </a>
            </div>

            {/* Google Maps Section */}
            <LocationMap />
          </div>

          {/* Right: Customer Enquiry Form */}
          <div className="lg:col-span-6 reveal-section">
            <div className="bg-white border border-[#DEDAD0] p-6 sm:p-9">
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-[#0A0A0A] text-[#C6A15B] mb-5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#0A0A0A]">
                    Enquiry ready for {submitted.name}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E4E4E]">
                    Thank you for reaching out to Arshath Tailor regarding{' '}
                    <strong className="text-[#0A0A0A] font-semibold">{submitted.service}</strong>.
                    Tap below to send these exact details directly to our WhatsApp for the fastest
                    reply, or call us at{' '}
                    <span className="font-semibold text-[#0A0A0A] tabular-nums">
                      {SHOP_CONFIG.phoneDisplay}
                    </span>
                    .
                  </p>

                  <dl className="mt-6 space-y-2.5 border-y border-[#EAE6DC] py-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6B6B6B]">Phone</dt>
                      <dd className="font-medium text-[#0A0A0A] tabular-nums">{submitted.phone}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6B6B6B]">Service</dt>
                      <dd className="font-medium text-[#0A0A0A]">{submitted.service}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6B6B6B] mb-1">Message</dt>
                      <dd className="text-[#2E2E2E] leading-relaxed">{submitted.message}</dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(enquiryWhatsAppText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 bg-[#C6A15B] px-6 text-sm font-semibold text-[#0A0A0A] hover:bg-[#D7B87A] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-12 items-center justify-center border border-[#CFCAC0] px-6 text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                      Send an Enquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#5A5A5A]">
                      Tell us what you need stitched or altered, and we will guide you on fabric,
                      timing, and pricing.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#2A2A2A] mb-1.5"
                    >
                      Full Name <span className="text-[#9B2C2C]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      className={`h-11 w-full border bg-[#FAFAF8] px-3.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/50 ${
                        errors.name ? 'border-[#9B2C2C]' : 'border-[#D7D2C6] focus:border-[#8B6A2C]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#2A2A2A] mb-1.5"
                    >
                      Phone Number <span className="text-[#9B2C2C]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      className={`h-11 w-full border bg-[#FAFAF8] px-3.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/50 ${
                        errors.phone ? 'border-[#9B2C2C]' : 'border-[#D7D2C6] focus:border-[#8B6A2C]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#2A2A2A] mb-1.5"
                    >
                      Service Required <span className="text-[#9B2C2C]" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'enquiry-service-error' : undefined}
                      className={`h-11 w-full border bg-[#FAFAF8] px-3.5 text-sm text-[#0A0A0A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/50 ${
                        errors.service ? 'border-[#9B2C2C]' : 'border-[#D7D2C6] focus:border-[#8B6A2C]'
                      }`}
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                    {errors.service && (
                      <p
                        id="enquiry-service-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#2A2A2A] mb-1.5"
                    >
                      Message <span className="text-[#9B2C2C]" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Describe the garment, fabric, alteration needed, or preferred pickup date..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                      className={`w-full border bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/50 resize-y ${
                        errors.message ? 'border-[#9B2C2C]' : 'border-[#D7D2C6] focus:border-[#8B6A2C]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#C6A15B] px-6 text-sm font-semibold tracking-wide text-[#0A0A0A] hover:bg-[#D7B87A] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6A2C]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
