'use client';

import { FormEvent, useState } from 'react';
import {
  LuCircleCheck,
  LuClock,
  LuMail,
  LuMapPin,
  LuPhone,
} from 'react-icons/lu';
import { AgricultureContact2, ContactInfoRow } from '@/types/templates.types';

interface ContactProps {
  data: AgricultureContact2;
}

function renderContactIcon(type: ContactInfoRow['type']) {
  switch (type) {
    case 'phone':
      return <LuPhone className="h-6 w-6 text-[var(--color-primary)]" />;
    case 'email':
      return <LuMail className="h-6 w-6 text-[var(--color-primary)]" />;
    case 'address':
      return <LuMapPin className="h-6 w-6 text-[var(--color-primary)]" />;
  }
}

export function Contact({ data }: ContactProps) {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [acreage, setAcreage] = useState<string>('');
  const [service, setService] = useState<string>(data.form.serviceOptions[0] || '');
  const [message, setMessage] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setAcreage('');
    setService(data.form.serviceOptions[0] || '');
    setMessage('');
  };

  return (
    <section id="contact" className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="mb-8 lg:mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {data.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[var(--color-heading)] sm:text-4xl">
                {data.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-text)]">
                {data.description}
              </p>
            </div>

            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {data.infoRows.map((row, idx) => (
                <a
                  key={`${row.id}-${idx}`}
                  href={row.href}
                  className="flex items-start gap-4 py-4 transition-colors hover:text-[var(--color-primary)]"
                >
                  <div className="mt-1 shrink-0">{renderContactIcon(row.type)}</div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {row.label}
                    </div>
                    <div className="mt-0.5 text-base font-semibold text-[var(--color-heading)]">
                      {row.value}
                    </div>
                  </div>
                </a>
              ))}

              <div className="flex items-start gap-4 py-4">
                <div className="mt-1 shrink-0">
                  <LuClock className="h-6 w-6 text-[var(--color-primary)]" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {data.hoursLabel}
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-[var(--color-heading)]">
                    {data.hoursValue}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <LuCircleCheck className="h-14 w-14 text-[var(--color-primary)]" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-[var(--color-heading)]">
                    {data.form.successTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
                    {data.form.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] px-5 py-2.5 text-sm font-semibold text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)]"
                  >
                    {data.form.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[var(--color-heading)]">
                      {data.form.heading}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                      {data.form.subheading}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)]"
                      >
                        {data.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={data.form.namePlaceholder}
                        className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)]"
                      >
                        {data.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={data.form.emailPlaceholder}
                        className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-acreage"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)]"
                      >
                        {data.form.acreageLabel}
                      </label>
                      <input
                        id="contact-acreage"
                        type="text"
                        required
                        value={acreage}
                        onChange={(e) => setAcreage(e.target.value)}
                        placeholder={data.form.acreagePlaceholder}
                        className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)]"
                      >
                        {data.form.serviceLabel}
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                      >
                        {data.form.serviceOptions.map((opt, idx) => (
                          <option key={`opt-${idx}`} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)]"
                    >
                      {data.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={data.form.messagePlaceholder}
                      className="w-full resize-none rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-primary-hover)] sm:w-auto"
                  >
                    {data.form.submitLabel}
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
