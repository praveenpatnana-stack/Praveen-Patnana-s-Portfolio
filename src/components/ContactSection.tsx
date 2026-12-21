import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import {
  contactConfig,
  personalIdentity,
  socialLinks,
} from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'delivered' }
  | { status: 'unconfigured'; mailtoHref: string; formattedBody: string }
  | { status: 'error'; errorMessage: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    status: 'idle',
  });
  const [emailCopied, setEmailCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submissionState.status !== 'idle') {
      setSubmissionState({ status: 'idle' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalIdentity.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleCopyDraft = async (formattedBody: string) => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint = contactConfig.submissionEndpoint.trim();

    if (!endpoint) {
      const formattedBody = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
      const mailtoHref = `mailto:${encodeURIComponent(
        personalIdentity.email
      )}?subject=${encodeURIComponent(
        values.subject.trim()
      )}&body=${encodeURIComponent(
        `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
      )}`;

      setSubmissionState({
        status: 'unconfigured',
        mailtoHref,
        formattedBody,
      });
      return;
    }

    setSubmissionState({ status: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status}).`);
      }

      setSubmissionState({ status: 'delivered' });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmissionState({
        status: 'error',
        errorMessage:
          'Unable to reach the configured submission service. Please try again or email directly.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-[#E5E4E0] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading, Direct Email & Social Links */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
                {contactConfig.heading}
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#52525B] md:text-base">
                {contactConfig.subheading}
              </p>

              {/* Direct Email */}
              <div className="mt-10 border-t border-[#E5E4E0] pt-6">
                <p className="text-xs font-medium tracking-wide text-[#71717A]">
                  {contactConfig.directEmailLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${personalIdentity.email}`}
                    className="font-display text-lg font-medium text-[#111111] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:decoration-[#111111]"
                  >
                    {personalIdentity.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#E5E4E0] px-3 py-1 text-xs font-medium text-[#52525B] transition-colors hover:border-[#111111] hover:text-[#111111]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#111111]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-10 border-t border-[#E5E4E0] pt-6">
              <p className="text-xs font-medium tracking-wide text-[#71717A]">
                {contactConfig.socialsLabel}
              </p>
              <ul className="mt-3 divide-y divide-[#E5E4E0]">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[44px] items-center justify-between py-2.5 text-sm transition-colors hover:text-[#1D4ED8]"
                    >
                      <span className="font-medium text-[#111111] group-hover:text-[#1D4ED8]">
                        {link.label}
                      </span>
                      <span className="flex items-center gap-2 text-xs text-[#71717A] group-hover:text-[#111111]">
                        <span>{link.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="border border-[#E5E4E0] bg-[#FFFFFF] p-6 md:p-10 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-wide text-[#52525B]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your Name"
                    className={`mt-2 w-full border bg-[#FAF9F7] px-3.5 py-3 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-[#111111] focus:outline-none ${
                      errors.name ? 'border-[#B91C1C]' : 'border-[#E5E4E0]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#B91C1C]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium tracking-wide text-[#52525B]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`mt-2 w-full border bg-[#FAF9F7] px-3.5 py-3 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-[#111111] focus:outline-none ${
                      errors.email ? 'border-[#B91C1C]' : 'border-[#E5E4E0]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#B91C1C]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium tracking-wide text-[#52525B]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="Project collaboration or inquiry"
                  className={`mt-2 w-full border bg-[#FAF9F7] px-3.5 py-3 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-[#111111] focus:outline-none ${
                    errors.subject ? 'border-[#B91C1C]' : 'border-[#E5E4E0]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#B91C1C]"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-wide text-[#52525B]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Share a brief overview of what you have in mind."
                  className={`mt-2 w-full resize-y border bg-[#FAF9F7] px-3.5 py-3 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-[#111111] focus:outline-none ${
                    errors.message ? 'border-[#B91C1C]' : 'border-[#E5E4E0]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#B91C1C]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submissionState.status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#111111] px-6 py-3 text-sm font-medium text-[#FAF9F7] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#27272A] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submissionState.status === 'submitting'
                      ? contactConfig.submittingLabel
                      : contactConfig.submitLabel}
                  </span>
                </button>

                <span className="text-xs text-[#71717A]">
                  {contactConfig.validationNote}
                </span>
              </div>

              {/* Honest Submission Feedback States */}
              {submissionState.status === 'delivered' && (
                <div
                  role="status"
                  className="border border-[#D4D4D8] bg-[#F2F1EE] p-4 text-sm text-[#111111]"
                >
                  <p className="font-medium">Message delivered.</p>
                  <p className="mt-1 text-xs text-[#52525B]">
                    Thank you for reaching out. Your message has been sent via the
                    configured endpoint.
                  </p>
                </div>
              )}

              {submissionState.status === 'unconfigured' && (
                <div
                  role="status"
                  className="border border-[#D4D4D8] bg-[#F2F1EE] p-5 text-sm text-[#111111]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">
                        Form validated — email delivery service not configured
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                        This static site does not include an active form backend yet.
                        To avoid falsely reporting delivery, send your validated draft
                        directly through your email client or copy it below.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={submissionState.mailtoHref}
                          className="inline-flex min-h-[40px] items-center gap-2 bg-[#111111] px-4 py-2 text-xs font-medium text-[#FAF9F7] transition-colors hover:bg-[#27272A]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopyDraft(submissionState.formattedBody)
                          }
                          className="inline-flex min-h-[40px] items-center gap-2 border border-[#D4D4D8] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
                        >
                          {draftCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Draft Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {submissionState.status === 'error' && (
                <div
                  role="alert"
                  className="border border-[#B91C1C]/30 bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
                >
                  <p className="font-medium">Delivery failed</p>
                  <p className="mt-1 text-xs">{submissionState.errorMessage}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
