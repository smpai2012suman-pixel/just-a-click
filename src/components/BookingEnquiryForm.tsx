import React, { useState } from 'react';
import { MessageCircle, Copy, Check, AlertCircle, Send } from 'lucide-react';
import {
  EVENT_TYPE_OPTIONS,
  SERVICES_LIST,
  UI_COPY,
} from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import {
  BookingEnquiryData,
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { SectionHeader } from './SectionHeader';

interface BookingEnquiryFormProps {
  showHeader?: boolean;
  compact?: boolean;
}

const INITIAL_FORM: BookingEnquiryData = {
  fullName: '',
  mobileNumber: '',
  email: '',
  weddingDate: '',
  eventType: 'Wedding',
  weddingLocation: '',
  preferredService: 'Wedding Photography',
  additionalMessage: '',
};

export function BookingEnquiryForm({
  showHeader = true,
  compact = false,
}: BookingEnquiryFormProps) {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState<BookingEnquiryData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingEnquiryData, string>>>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingEnquiryData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingEnquiryData, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName =
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার পুরো নাম লিখুন।'
          : 'Please enter your full name.';
    }

    const cleanedPhone = form.mobileNumber.replace(/[^\d+]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 10) {
      nextErrors.mobileNumber =
        lang === 'bn'
          ? 'অনুগ্রহ করে একটি সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।'
          : 'Please enter a valid mobile number (at least 10 digits).';
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email =
        lang === 'bn'
          ? 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা দিন।'
          : 'Please enter a valid email address.';
    }

    if (!form.weddingDate.trim()) {
      nextErrors.weddingDate =
        lang === 'bn'
          ? 'অনুগ্রহ করে সম্ভাব্য অনুষ্ঠানের তারিখ নির্বাচন করুন।'
          : 'Please select your preferred event or wedding date.';
    }

    if (!form.weddingLocation.trim()) {
      nextErrors.weddingLocation =
        lang === 'bn'
          ? 'অনুগ্রহ করে অনুষ্ঠানের স্থান বা শহরের নাম লিখুন।'
          : 'Please enter the wedding or event location.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildEnquiryWhatsAppMessage(form);
    setGeneratedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = generatedMessage ? buildWhatsAppUrl(generatedMessage) : '';

  const inputBase =
    'w-full bg-[#121212] border border-[#D6B77A]/25 px-4 py-3 text-sm text-[#F8F5EF] placeholder:text-[#B9B2A5]/55 focus:border-[#D6B77A] focus:outline-none transition-colors min-h-[46px]';

  return (
    <section
      id="booking-enquiry"
      className={compact ? '' : 'py-20 sm:py-28 bg-[#0E0E0E] border-t border-[#D6B77A]/12'}
    >
      <div className={compact ? '' : 'mx-auto max-w-4xl px-4 sm:px-6 lg:px-8'}>
        {showHeader && (
          <SectionHeader
            align="center"
            kicker={t(UI_COPY.enquiryKicker)}
            heading={t(UI_COPY.enquiryHeading)}
            subtitle={
              lang === 'bn'
                ? 'নিচের ফর্মটি পূরণ করুন — আপনার বিবরণ দিয়ে সরাসরি হোয়াটসঅ্যাপ এনকোয়ারি মেসেজ তৈরি হয়ে যাবে। কোনো তথ্য সার্ভারে সংরক্ষিত হয় না।'
                : 'Share your celebration details below to generate a formatted WhatsApp booking enquiry directly for Just A Click. Availability is confirmed directly by our studio.'
            }
          />
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className={`${showHeader ? 'mt-12' : ''} border border-[#D6B77A]/20 bg-[#141414] p-6 sm:p-10`}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn' ? 'পুরো নাম *' : 'Full Name *'}
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={handleChange}
                placeholder={lang === 'bn' ? 'আপনার পুরো নাম' : 'Your full name'}
                className={inputBase}
              />
              {errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label
                htmlFor="mobileNumber"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
              </label>
              <input
                id="mobileNumber"
                name="mobileNumber"
                type="tel"
                required
                value={form.mobileNumber}
                onChange={handleChange}
                placeholder="+91 98XXX XXXXX"
                className={inputBase}
              />
              {errors.mobileNumber && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.mobileNumber}</span>
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className={inputBase}
              />
              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Wedding Date */}
            <div>
              <label
                htmlFor="weddingDate"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn' ? 'বিয়ের / অনুষ্ঠানের তারিখ *' : 'Wedding Date *'}
              </label>
              <input
                id="weddingDate"
                name="weddingDate"
                type="date"
                required
                value={form.weddingDate}
                onChange={handleChange}
                className={`${inputBase} [color-scheme:dark]`}
              />
              {errors.weddingDate && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.weddingDate}</span>
                </p>
              )}
            </div>

            {/* Event Type */}
            <div>
              <label
                htmlFor="eventType"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn' ? 'অনুষ্ঠানের ধরন *' : 'Event Type *'}
              </label>
              <select
                id="eventType"
                name="eventType"
                value={form.eventType}
                onChange={handleChange}
                className={inputBase}
              >
                {EVENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-[#121212]">
                    {t(opt.label)}
                  </option>
                ))}
              </select>
            </div>

            {/* Wedding Location */}
            <div>
              <label
                htmlFor="weddingLocation"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn' ? 'অনুষ্ঠানের স্থান *' : 'Wedding Location *'}
              </label>
              <input
                id="weddingLocation"
                name="weddingLocation"
                type="text"
                required
                value={form.weddingLocation}
                onChange={handleChange}
                placeholder={
                  lang === 'bn'
                    ? 'যেমন: কলকাতা, হাওড়া, সল্টলেক'
                    : 'e.g., Kolkata, Salt Lake, Howrah'
                }
                className={inputBase}
              />
              {errors.weddingLocation && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.weddingLocation}</span>
                </p>
              )}
            </div>

            {/* Preferred Photography Service */}
            <div className="sm:col-span-2">
              <label
                htmlFor="preferredService"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn'
                  ? 'পছন্দের ফটোগ্রাফি পরিষেবা *'
                  : 'Preferred Photography Service *'}
              </label>
              <select
                id="preferredService"
                name="preferredService"
                value={form.preferredService}
                onChange={handleChange}
                className={inputBase}
              >
                {SERVICES_LIST.map((service) => (
                  <option
                    key={service.id}
                    value={service.title.en}
                    className="bg-[#121212]"
                  >
                    {service.number}. {t(service.title)}
                  </option>
                ))}
              </select>
            </div>

            {/* Additional Message */}
            <div className="sm:col-span-2">
              <label
                htmlFor="additionalMessage"
                className="block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase mb-2"
              >
                {lang === 'bn' ? 'অতিরিক্ত বার্তা' : 'Additional Message'}
              </label>
              <textarea
                id="additionalMessage"
                name="additionalMessage"
                rows={4}
                value={form.additionalMessage}
                onChange={handleChange}
                placeholder={
                  lang === 'bn'
                    ? 'অনুষ্ঠানের দিনসংখ্যা, ভেন্যু বা আপনার বিশেষ কোনো চাওয়া থাকলে লিখুন...'
                    : 'Share the number of ceremonies, preferred package collection, or any special ideas...'
                }
                className={`${inputBase} min-h-[112px] resize-y`}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#B9B2A5] max-w-md">
              {lang === 'bn'
                ? 'এই ফর্মটি কোনো ডেটাবেসে তথ্য সংরক্ষণ করে না — এটি সরাসরি আপনার জন্য একটি হোয়াটসঅ্যাপ এনকোয়ারি বার্তা তৈরি করে।'
                : 'No account or server storage required — submitting prepares your formatted WhatsApp message directly for +91 94774 68114.'}
            </p>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 bg-[#D6B77A] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[48px] whitespace-nowrap"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? 'হোয়াটসঅ্যাপ বার্তা তৈরি করুন'
                  : 'Prepare WhatsApp Enquiry'}
              </span>
            </button>
          </div>

          {/* Ready-to-Send WhatsApp Preview Panel */}
          {generatedMessage && (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 border border-[#D6B77A]/45 bg-[#100F0C] p-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-[#D6B77A]/20">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#D6B77A] uppercase">
                    {lang === 'bn'
                      ? 'হোয়াটসঅ্যাপ এনকোয়ারি প্রস্তুত'
                      : 'Your WhatsApp Enquiry Is Ready'}
                  </p>
                  <p className="mt-1 text-xs text-[#B9B2A5]">
                    {lang === 'bn'
                      ? 'নিচের বাটনে ক্লিক করে সরাসরি Just A Click-এর হোয়াটসঅ্যাপে পাঠান। তারিখ নিশ্চিতকরণ স্টুডিওর উত্তর সাপেক্ষে।'
                      : 'Click below to send this enquiry directly to Just A Click on WhatsApp. Booking dates are confirmed only after studio reply.'}
                  </p>
                </div>
              </div>

              <pre className="mt-4 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F8F5EF]/90 bg-[#090909] border border-[#D6B77A]/15 p-4">
                {generatedMessage}
              </pre>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#D6B77A] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[46px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'bn'
                      ? 'হোয়াটসঅ্যাপে এখনই পাঠান'
                      : 'Open & Send in WhatsApp'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/40 px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[46px] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                      <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'bn' ? 'বার্তা কপি করুন' : 'Copy Message'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
