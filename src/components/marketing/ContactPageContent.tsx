"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { COPY } from "@/lib/copy";
import { cn } from "@/lib/utils";
import { contactSchema, type ContactValues } from "@/lib/validators/contact";

type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const primaryButtonClassName =
  "inline-flex items-center justify-center bg-[#1A1514] px-8 py-4 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#D8D0C5] hover:text-[#1A1514] border border-[#1A1514] disabled:opacity-50";

const secondaryButtonClassName =
  "inline-flex items-center justify-center border border-[#1A1514] px-8 py-4 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1514] transition-all hover:bg-[#1A1514] hover:text-white";

const inputClassName =
  "w-full border-b border-[#D8D0C5] bg-transparent px-0 py-3 font-body text-lg text-[#1A1514] outline-none transition-colors placeholder:text-[#EFEBE5] focus:border-[#1A1514]";

const textAreaClassName = `${inputClassName} min-h-[8rem] resize-y leading-[1.8]`;

export function ContactPageContent() {
  const { page, cards, form, success } = COPY.contact;
  const [values, setValues] = useState<ContactValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draftReady, setDraftReady] = useState(false);

  const draftBody = [
    "Merhaba,",
    "",
    `Ad Soyad: ${values.name}`,
    `E-posta: ${values.email}`,
    `Konu: ${values.subject}`,
    "",
    "Mesaj:",
    values.message,
  ].join("\n");

  const mailtoHref = createMailtoHref({
    email: cards.email.value,
    subject: values.subject || "Destek Talebi",
    body: draftBody,
  });

  function updateField<Key extends keyof ContactValues>(
    field: Key,
    nextValue: ContactValues[Key]
  ) {
    setValues((current) => ({ ...current, [field]: nextValue }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: ContactErrors = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactValues;
        nextErrors[key] = issue.message;
      }

      setErrors(nextErrors);
      setDraftReady(false);
      return;
    }

    setErrors({});
    setDraftReady(true);
  }

  return (
    <main className="bg-[#FCFBF9] pt-40 pb-32">
      <section className="relative px-6 sm:px-8 md:px-12">
        <div className="relative mx-auto grid max-w-[1400px] gap-16 xl:grid-cols-[0.88fr_1.12fr]">
          <motion.aside
            className="xl:sticky xl:top-32 xl:self-start"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276] mb-6 block">
              {page.eyebrow}
            </span>

            <h1 className="font-heading text-5xl font-light leading-tight text-[#1A1514] md:text-6xl lg:text-[4.5rem]">
              {page.title}
            </h1>
            <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-[#7A7268]">
              {page.subtitle}
            </p>
            <p className="mt-4 max-w-xl font-body text-sm leading-[1.85] text-[#8C8276] italic">
              {page.reassurance}
            </p>

            <div className="mt-16 bg-[#1A1514] text-[#FCFBF9] p-10 md:p-12 relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_#FCFBF9_0%,_transparent_50%)]" />
              <div className="relative z-10">
                <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#8C8276] mb-6 block">
                  {page.railEyebrow}
                </span>
                <p className="font-heading text-4xl font-light leading-tight text-white">
                  {page.railTitle}
                </p>
                <p className="mt-4 font-body text-base leading-relaxed text-[#D8D0C5]">
                  {page.railDescription}
                </p>

                <div className="mt-12 pt-8 border-t border-white/10">
                  <p className="font-heading text-2xl font-light text-white mb-6">
                    {page.promiseTitle}
                  </p>
                  <div className="grid gap-4">
                    {page.promiseItems.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-4 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                      >
                        <span className="mt-2 h-1 w-1 bg-white" />
                        <span className="font-body text-sm leading-relaxed text-[#D8D0C5]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 grid sm:grid-cols-2 gap-4 border-t border-white/10 pt-8">
                    <Link className={primaryButtonClassName} href="/tasarimlar">
                      {page.ctaPrimary}
                    </Link>
                    <Link className={secondaryButtonClassName} style={{ borderColor: 'white', color: 'white' }} href="/fiyatlar">
                      {page.ctaSecondary}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>

          <section className="min-w-0">
            <div className="grid gap-5 md:grid-cols-2">
              <InfoCard
                delay={0.08}
                description={cards.email.description}
                href={cards.email.href}
                icon={<EnvelopeIcon />}
                label={cards.email.label}
                value={cards.email.value}
              />

              <motion.article
                className="border border-[#D8D0C5] p-8 md:p-10 flex flex-col justify-between"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
              >
                <div>
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.3em] text-[#8C8276] mb-4">
                    {cards.social.label}
                  </p>
                  <p className="font-heading text-3xl font-light text-[#1A1514]">
                    DM ile ilk teması kurun.
                  </p>
                  <p className="mt-4 font-body text-sm leading-relaxed text-[#7A7268]">
                    {cards.social.description}
                  </p>
                </div>

                <div className="mt-12 flex flex-wrap gap-4 border-t border-[#D8D0C5] pt-8">
                  {cards.social.items.map((item) => (
                    <a
                      key={item.label}
                      className="text-[10px] font-bold uppercase tracking-widest text-[#1A1514] border-b border-[#1A1514] pb-0.5 hover:text-[#8C8276] hover:border-[#8C8276] transition-colors"
                      href={item.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </motion.article>

              <InfoCard
                delay={0.2}
                description={cards.response.description}
                icon={<ClockIcon />}
                label={cards.response.label}
                value={cards.response.value}
              />

              <InfoCard
                delay={0.26}
                description={cards.studio.description}
                icon={<CompassIcon />}
                label={cards.studio.label}
                value={cards.studio.value}
              />
            </div>

            <motion.div
              className="mt-6 border border-[#D8D0C5] bg-white p-8 md:p-12 shadow-2xl"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              {!draftReady ? (
                <div className="grid gap-12">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276] mb-4 block">
                      {form.eyebrow}
                    </span>
                    <h2 className="font-heading text-4xl font-light leading-tight text-[#1A1514]">
                      {form.title}
                    </h2>
                    <p className="mt-4 font-body text-lg leading-relaxed text-[#7A7268]">
                      {form.subtitle}
                    </p>
                  </div>

                  <form className="grid gap-8 border-t border-[#D8D0C5] pt-12" onSubmit={handleSubmit}>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-[#8C8276] mb-6">
                        {form.quickTopicsLabel}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        {form.quickTopics.map((topic) => (
                          <button
                            key={topic}
                            className={cn(
                              "border px-6 py-3 text-[9px] font-bold uppercase tracking-widest transition-colors",
                              values.subject === topic
                                ? "border-[#1A1514] bg-[#1A1514] text-white"
                                : "border-[#D8D0C5] text-[#1A1514] hover:border-[#1A1514]"
                            )}
                            onClick={() => updateField("subject", topic)}
                            type="button"
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <Field error={errors.name} label={form.name}>
                        <input
                          autoComplete="name"
                          className={inputClassName}
                          name="name"
                          onChange={(event) => updateField("name", event.target.value)}
                          placeholder={form.placeholders.name}
                          value={values.name}
                        />
                      </Field>

                      <Field error={errors.email} label={form.email}>
                        <input
                          autoComplete="email"
                          className={inputClassName}
                          name="email"
                          onChange={(event) => updateField("email", event.target.value)}
                          placeholder={form.placeholders.email}
                          type="email"
                          value={values.email}
                        />
                      </Field>
                    </div>

                    <Field error={errors.subject} label={form.subject}>
                      <input
                        className={inputClassName}
                        name="subject"
                        onChange={(event) => updateField("subject", event.target.value)}
                        placeholder={form.placeholders.subject}
                        value={values.subject}
                      />
                    </Field>

                    <Field error={errors.message} label={form.message}>
                      <textarea
                        className={textAreaClassName}
                        name="message"
                        onChange={(event) => updateField("message", event.target.value)}
                        placeholder={form.placeholders.message}
                        value={values.message}
                      />
                    </Field>

                    <label className="flex items-start gap-4 cursor-pointer">
                      <input
                        checked={values.consent}
                        className="mt-1 h-4 w-4 rounded-none border-[#D8D0C5] accent-[#1A1514]"
                        onChange={(event) => updateField("consent", event.target.checked)}
                        type="checkbox"
                      />
                      <span className="grid gap-1">
                        <span className="font-body text-sm leading-relaxed text-[#7A7268]">
                          {form.consent}
                        </span>
                        {errors.consent && (
                          <span className="font-body text-[10px] font-bold uppercase tracking-widest text-rose-600">{errors.consent}</span>
                        )}
                      </span>
                    </label>

                    <div className="flex flex-col gap-6 border-t border-[#D8D0C5] pt-8 md:flex-row md:items-center md:justify-between">
                      <p className="max-w-sm font-body text-xs leading-relaxed text-[#8C8276] italic">
                        {form.helper}
                      </p>
                      <button className={primaryButtonClassName} type="submit">
                        {form.cta}
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="grid gap-12">
                  <div className="border border-[#1A1514] bg-[#1A1514] text-white p-10 md:p-12">
                    <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#8C8276] mb-6 block">
                      {success.badge}
                    </span>
                    <h2 className="font-heading text-4xl font-light text-white">
                      {success.title}
                    </h2>
                    <p className="mt-6 font-body text-lg leading-relaxed text-[#D8D0C5]">
                      {success.body(values.email)}
                    </p>

                    <div className="mt-12 flex flex-col gap-4 sm:flex-row border-t border-white/10 pt-8">
                      <a className={primaryButtonClassName} style={{ background: 'white', color: '#1A1514', borderColor: 'white' }} href={mailtoHref}>
                        {success.primaryCta}
                      </a>
                      <a
                        className={secondaryButtonClassName}
                        style={{ color: 'white', borderColor: 'white' }}
                        href={cards.social.items[0]?.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {success.secondaryCta}
                      </a>
                    </div>
                  </div>

                  <div className="border border-[#D8D0C5] p-8 md:p-10">
                    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#D8D0C5] pb-8 mb-8">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#8C8276] mb-2">
                          {success.previewLabel}
                        </p>
                        <p className="font-heading text-2xl font-light text-[#1A1514]">
                          {values.subject}
                        </p>
                      </div>

                      <button
                        className="text-[9px] font-bold uppercase tracking-widest text-[#1A1514] border-b border-[#1A1514] pb-0.5 hover:text-[#8C8276] hover:border-[#8C8276] transition-colors"
                        onClick={() => setDraftReady(false)}
                        type="button"
                      >
                        {success.tertiaryCta}
                      </button>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 mb-8">
                      <SummaryItem label={form.name} value={values.name} />
                      <SummaryItem label={form.email} value={values.email} />
                    </div>

                    <div className="bg-[#FCFBF9] p-8 border border-[#D8D0C5]">
                      <pre className="whitespace-pre-wrap font-body text-sm leading-relaxed text-[#7A7268] font-serif italic">
                        {draftBody}
                      </pre>
                    </div>

                    <div className="mt-12 flex justify-center border-t border-[#D8D0C5] pt-8">
                      <Link className={secondaryButtonClassName} href="/tasarimlar">
                        {success.browseCta}
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </section>
        </div>
      </section>
    </main>
  );
}

function Field({
  children,
  error,
  label,
}: {
  children: React.ReactNode;
  error?: string;
  label: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="font-body text-[9px] font-bold uppercase tracking-widest text-[#8C8276]">{label}</span>
      {children}
      {error && <span className="font-body text-[10px] font-bold text-rose-600 mt-1 uppercase tracking-widest">{error}</span>}
    </label>
  );
}

function InfoCard({
  delay,
  description,
  href,
  icon,
  label,
  value,
}: {
  delay: number;
  description: string;
  href?: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  const content = (
    <div className="flex flex-col h-full">
      <p className="font-body text-[9px] font-bold uppercase tracking-[0.3em] text-[#8C8276] mb-4">
        {label}
      </p>
      <p className="font-heading text-3xl font-light leading-tight text-[#1A1514]">
        {value}
      </p>
      <p className="mt-4 font-body text-sm leading-relaxed text-[#7A7268] flex-1">{description}</p>
    </div>
  );

  return (
    <motion.article
      className="border border-[#D8D0C5] p-8 md:p-10 transition-colors hover:bg-white hover:shadow-xl group"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
    >
      {href ? (
        <a className="block h-full" href={href}>
          {content}
        </a>
      ) : (
        content
      )}
    </motion.article>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-[#D8D0C5] pb-4">
      <p className="font-body text-[9px] font-bold uppercase tracking-widest text-[#8C8276]">
        {label}
      </p>
      <p className="mt-2 font-body text-lg font-light text-[#1A1514]">{value}</p>
    </div>
  );
}

function createMailtoHref({
  body,
  email,
  subject,
}: {
  body: string;
  email: string;
  subject: string;
}) {
  const params = new URLSearchParams({
    subject,
    body,
  });

  return `mailto:${email}?${params.toString()}`;
}

function EnvelopeIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 7.5h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="m5 8 7 5 7-5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
      <path
        d="M12 3v4m0 10v4M3 12h4m10 0h4m-3.2-6.8-2.8 2.8m0 8 2.8 2.8m-13.6 0 2.8-2.8m0-8L4.2 5.2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5v5l3 2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m14.9 9.1-4.5 1.5-1.3 4.3 4.5-1.5 1.3-4.3Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
