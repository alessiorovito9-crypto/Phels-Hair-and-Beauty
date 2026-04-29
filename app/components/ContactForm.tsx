"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  message: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  message: ""
};

const services = [
  "Haircut",
  "Colour",
  "Styling",
  "Kids' Cut",
  "Beauty Treatment",
  "Consultation",
  "Other"
];

export default function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (field: keyof FormState, val: string) => {
    setValues((v) => ({ ...v, [field]: val }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (v: FormState): Partial<FormState> => {
    const e: Partial<FormState> = {};
    if (!v.name.trim()) e.name = "Please tell us your name.";
    if (!v.phone.trim()) e.phone = "We need a number to contact you.";
    else if (!/^[0-9+()\s-]{7,}$/.test(v.phone.trim()))
      e.phone = "Please enter a valid phone number.";
    if (!v.service) e.service = "Please choose a service.";
    if (!v.message.trim()) e.message = "A short message helps us prepare.";
    return e;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) return;

    setSubmitting(true);
    // No backend connected yet — simulate submission so the user sees a result.
    // Replace this with a real API call (e.g. POST /api/contact) when ready.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setValues(initial);
    }, 700);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white/90 backdrop-blur p-8 border border-charcoal-800/5 shadow-soft text-center animate-fade-in">
        <div className="mx-auto h-14 w-14 rounded-full bg-blush-100 grid place-items-center text-gold-600">
          <svg className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path
              fillRule="evenodd"
              d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <h3 className="font-serif text-2xl mt-5 text-charcoal-900">
          Thank you — we&rsquo;ll be in touch shortly.
        </h3>
        <p className="text-sm text-charcoal-700/80 mt-3">
          Phel will reach out to confirm your booking. In the meantime, feel
          free to call us anytime.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-gold-600 hover:text-gold-500 underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl bg-white/90 backdrop-blur p-7 md:p-8 border border-charcoal-800/5 shadow-soft space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          label="Your name"
          error={errors.name}
          input={
            <input
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClass(!!errors.name)}
              placeholder="Jane Doe"
              required
            />
          }
        />
        <Field
          label="Phone number"
          error={errors.phone}
          input={
            <input
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={inputClass(!!errors.phone)}
              placeholder="081 234 5678"
              required
            />
          }
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          label="Service"
          error={errors.service}
          input={
            <select
              value={values.service}
              onChange={(e) => update("service", e.target.value)}
              className={inputClass(!!errors.service)}
              required
            >
              <option value="">Choose a service…</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          }
        />
        <Field
          label="Preferred date"
          input={
            <input
              type="date"
              value={values.date}
              onChange={(e) => update("date", e.target.value)}
              className={inputClass(false)}
            />
          }
        />
      </div>

      <Field
        label="Message"
        error={errors.message}
        input={
          <textarea
            rows={4}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            className={inputClass(!!errors.message)}
            placeholder="Tell us a little about what you're after…"
            required
          />
        }
      />

      <button
        type="submit"
        disabled={submitting}
        className="btn-gold w-full disabled:opacity-70 disabled:cursor-wait"
      >
        {submitting ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="text-xs text-charcoal-700/60 text-center">
        We&rsquo;ll get back to you by phone or WhatsApp during salon hours.
      </p>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl bg-cream-50 border ${
    hasError ? "border-blush-500" : "border-charcoal-800/10"
  } px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-700/40 focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500/50 transition`;
}

function Field({
  label,
  input,
  error
}: {
  label: string;
  input: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-charcoal-700/70 mb-2">
        {label}
      </span>
      {input}
      {error ? (
        <span className="block mt-1.5 text-xs text-blush-500">{error}</span>
      ) : null}
    </label>
  );
}
