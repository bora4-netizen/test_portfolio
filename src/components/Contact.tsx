import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  Clock3,
  LoaderCircle,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';
import { SocialLinks } from './ui/SocialLinks';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_ENDPOINT = (
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined
)?.trim();

type FieldName = 'name' | 'email' | 'subject' | 'message';
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FIELD_ORDER: FieldName[] = ['name', 'email', 'subject', 'message'];

export function Contact() {
  const { profile, socials } = portfolio;
  const { contact } = portfolio.sections;
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [usedMailto, setUsedMailto] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const isSending = status === 'sending';

  const validate = (nextValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!nextValues.name.trim()) {
      nextErrors.name = contact.errors.name;
    }

    const email = nextValues.email.trim();
    if (!email) {
      nextErrors.email = contact.errors.email;
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = contact.errors.emailInvalid;
    }

    if (!nextValues.subject.trim()) {
      nextErrors.subject = contact.errors.subject;
    }

    const message = nextValues.message.trim();
    if (!message) {
      nextErrors.message = contact.errors.message;
    } else if (message.length < 10) {
      nextErrors.message = contact.errors.messageShort;
    }

    return nextErrors;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as FieldName;
    const value = event.target.value;

    setValues((previous) => ({ ...previous, [field]: value }));

    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }

    if (status === 'error') {
      setStatus('idle');
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as FieldName;
    const fieldError = validate(values)[field];

    if (fieldError) {
      setErrors((previous) => ({ ...previous, [field]: fieldError }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) {
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => Boolean(nextErrors[field]));
    if (firstInvalid) {
      const fieldElement = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalid}"]`,
      );
      fieldElement?.focus();
      return;
    }

    setStatus('sending');
    setUsedMailto(false);

    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      };

      if (CONTACT_ENDPOINT) {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 12_000);

        let response: Response;
        try {
          response = await fetch(CONTACT_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
          });
        } finally {
          window.clearTimeout(timeoutId);
        }

        if (!response.ok) {
          throw new Error(`Contact request failed with status ${response.status}`);
        }
      } else {
        const body = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
          payload.subject,
        )}&body=${encodeURIComponent(body)}`;
        setUsedMailto(true);
      }

      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus('idle');
    setUsedMailto(false);
  };

  const fieldA11y = (field: FieldName) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: handleChange,
    onBlur: handleBlur,
    disabled: isSending,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    className: 'field-input',
  });

  return (
    <section id="contact" className="section-shell">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-[10%] top-[10%] h-[480px] w-[480px] rounded-full bg-emerald-500/[0.075] blur-[140px]" />
        <div className="absolute -right-[8%] bottom-[8%] h-[460px] w-[460px] rounded-full bg-cyan-500/[0.065] blur-[130px]" />
        <div className="absolute bottom-[25%] left-[42%] h-[320px] w-[320px] rounded-full bg-teal-500/[0.05] blur-[110px]" />
      </div>

      <div className="container-wide relative">
        <SectionHeading
          label={contact.label}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="mt-12 grid items-stretch gap-6 md:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-7">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18, margin: '0px 0px -70px 0px' }}
            transition={{ duration: 0.74, ease: EASE }}
            className="glass-card glow-frame relative flex flex-col overflow-hidden rounded-[30px] p-7 sm:p-9"
          >
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/[0.13] blur-[80px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-cyan-500/[0.09] blur-[80px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
              aria-hidden="true"
            />

            <div className="relative flex items-start justify-between gap-4">
              <span className="icon-tile h-12 w-12 rounded-2xl border-emerald-400/25 bg-emerald-400/10 text-emerald-300 shadow-[0_0_32px_-10px_rgba(52,211,153,0.7)]">
                <Mail className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Open to work
              </span>
            </div>

            <h3 className="relative mt-7 max-w-[19ch] font-display text-[1.7rem] font-semibold leading-[1.14] tracking-[-0.032em] text-heading sm:text-[2rem]">
              {contact.infoTitle}
            </h3>
            <p className="relative mt-4 text-sm leading-[1.85] text-slate-400 sm:text-[15px]">
              {contact.infoText}
            </p>

            <div className="relative mt-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2">
              <Clock3 className="h-3.5 w-3.5 text-cyan-300" strokeWidth={1.8} aria-hidden="true" />
              <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-slate-300">
                {contact.responseTime}
              </span>
            </div>

            <dl className="relative mt-8 space-y-3">
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.022] p-3.5 transition-colors duration-300 hover:border-emerald-400/25 hover:bg-emerald-400/[0.035]">
                <span className="icon-tile h-10 w-10 text-emerald-300">
                  <MapPin className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[8.5px] font-medium uppercase tracking-[0.22em] text-slate-500">
                    {contact.locationLabel}
                  </dt>
                  <dd className="mt-1 truncate text-sm font-medium text-slate-200">
                    {profile.location}
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.022] p-3.5 transition-colors duration-300 hover:border-emerald-400/25 hover:bg-emerald-400/[0.035]">
                <span className="icon-tile h-10 w-10 text-cyan-300">
                  <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[8.5px] font-medium uppercase tracking-[0.22em] text-slate-500">
                    {contact.emailLabel}
                  </dt>
                  <dd className="mt-1 truncate">
                    <a
                      href={`mailto:${profile.email}`}
                      className="group inline-flex max-w-full items-center gap-1.5 text-sm font-medium text-slate-200 transition-colors duration-300 hover:text-emerald-200"
                    >
                      <span className="truncate">{profile.email}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300"
                        aria-hidden="true"
                      />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="relative mt-auto pt-8">
              <div className="hairline mb-6 opacity-60" aria-hidden="true" />
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                {contact.socialsLabel}
              </p>
              <SocialLinks links={socials} className="mt-4" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18, margin: '0px 0px -70px 0px' }}
            transition={{ duration: 0.74, delay: 0.1, ease: EASE }}
            className="glass-card glow-frame relative flex flex-col overflow-hidden rounded-[30px] p-7 sm:p-9"
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/[0.11] blur-[85px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="relative flex min-h-[430px] flex-1 flex-col items-center justify-center py-10 text-center"
                >
                  <div className="relative">
                    <span
                      className="absolute inset-0 -m-3 animate-ping rounded-full border border-emerald-400/20"
                      style={{ animationDuration: '3s' }}
                      aria-hidden="true"
                    />
                    <span className="relative grid h-20 w-20 place-items-center rounded-full border border-emerald-400/35 bg-[radial-gradient(circle_at_32%_25%,rgba(52,211,153,0.3),rgba(16,185,129,0.1))] text-emerald-200 shadow-[0_0_55px_-8px_rgba(52,211,153,0.7),inset_0_1px_0_rgba(255,255,255,0.16)]">
                      <Check className="h-8 w-8" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-[1.65rem] font-semibold tracking-[-0.03em] text-heading sm:text-[1.85rem]">
                    {contact.successTitle}
                  </h3>
                  <p className="mt-3 max-w-[38ch] text-sm leading-[1.8] text-slate-400 sm:text-[15px]">
                    {usedMailto ? contact.mailtoSuccessMessage : contact.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-ghost group mt-8 !py-3"
                  >
                    <Send
                      className="h-4 w-4 text-emerald-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    {contact.resetLabel}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative flex flex-1 flex-col"
                  aria-busy={isSending}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
                        Contact form
                      </p>
                      <h3 className="mt-3 font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.03em] text-heading sm:text-[1.75rem]">
                        {contact.formTitle}
                      </h3>
                      <p className="mt-2.5 max-w-[42ch] text-sm leading-relaxed text-slate-400">
                        {contact.formNote}
                      </p>
                    </div>
                    <span className="icon-tile hidden h-12 w-12 shrink-0 rounded-2xl border-cyan-400/25 bg-cyan-400/10 text-cyan-300 shadow-[0_0_32px_-10px_rgba(34,211,238,0.65)] sm:grid">
                      <Send className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 flex items-center gap-1 text-[12.5px] font-semibold text-slate-200"
                      >
                        {contact.fields.name.label}
                        <span className="text-emerald-400" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        {...fieldA11y('name')}
                        type="text"
                        placeholder={contact.fields.name.placeholder}
                        autoComplete="name"
                        required
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-snug text-rose-300"
                        >
                          <CircleAlert
                            className="mt-px h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 flex items-center gap-1 text-[12.5px] font-semibold text-slate-200"
                      >
                        {contact.fields.email.label}
                        <span className="text-emerald-400" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        {...fieldA11y('email')}
                        type="email"
                        placeholder={contact.fields.email.placeholder}
                        autoComplete="email"
                        inputMode="email"
                        required
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-snug text-rose-300"
                        >
                          <CircleAlert
                            className="mt-px h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 flex items-center gap-1 text-[12.5px] font-semibold text-slate-200"
                    >
                      {contact.fields.subject.label}
                      <span className="text-emerald-400" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      {...fieldA11y('subject')}
                      type="text"
                      placeholder={contact.fields.subject.placeholder}
                      autoComplete="off"
                      required
                    />
                    {errors.subject ? (
                      <p
                        id="contact-subject-error"
                        className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-snug text-rose-300"
                      >
                        <CircleAlert
                          className="mt-px h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <label
                        htmlFor="contact-message"
                        className="flex items-center gap-1 text-[12.5px] font-semibold text-slate-200"
                      >
                        {contact.fields.message.label}
                        <span className="text-emerald-400" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <span className="font-mono text-[9px] font-medium tabular-nums tracking-[0.12em] text-slate-600">
                        {values.message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      {...fieldA11y('message')}
                      rows={5}
                      placeholder={contact.fields.message.placeholder}
                      className="field-input min-h-[152px] resize-y"
                      required
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-snug text-rose-300"
                      >
                        <CircleAlert
                          className="mt-px h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {status === 'error' ? (
                    <div
                      role="alert"
                      className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/25 bg-rose-400/[0.07] p-4 text-[12.5px] leading-relaxed text-rose-200"
                    >
                      <CircleAlert
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                        aria-hidden="true"
                      />
                      <span>
                        {contact.errors.submit}{' '}
                        <a
                          href={`mailto:${profile.email}`}
                          className="font-semibold text-rose-100 underline decoration-rose-300/50 underline-offset-2 transition-colors hover:text-white"
                        >
                          {profile.email}
                        </a>
                      </span>
                    </div>
                  ) : null}

                  <div className="mt-auto flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="btn-primary group w-full !px-7 !py-4 text-[13.5px] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {isSending ? (
                        <LoaderCircle
                          className="relative z-10 h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Send
                          className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {isSending ? contact.sendingLabel : contact.submitLabel}
                      </span>
                    </button>
                    <p className="flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-slate-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                      {profile.availability}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
