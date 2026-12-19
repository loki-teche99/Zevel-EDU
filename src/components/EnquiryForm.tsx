"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { getFirebaseFirestore } from "@/lib/firebase";

type Field =
  | "schoolName"
  | "contactName"
  | "designation"
  | "email"
  | "phone"
  | "city"
  | "studentCount"
  | "message"
  | "demoDate";

type FormValues = Record<Field, string>;
type FormErrors = Partial<Record<Field | "privacyConsent", string>>;

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const EMPTY: FormValues = {
  schoolName: "",
  contactName: "",
  designation: "",
  email: "",
  phone: "",
  city: "",
  studentCount: "",
  message: "",
  demoDate: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9\s\-()]{6,19}$/;

function localDateValue() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function validate(values: FormValues): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (values.schoolName.trim().length < 2) errors.schoolName = "Please enter your school's name.";
  if (values.contactName.trim().length < 2) errors.contactName = "Please enter your name.";
  if (!EMAIL.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!PHONE.test(values.phone.trim())) errors.phone = "Please enter a valid phone number.";
  if (values.city.trim().length < 2) errors.city = "Please enter your city.";
  if (values.studentCount.trim() && !/^\d{1,7}$/.test(values.studentCount.trim())) {
    errors.studentCount = "Enter a whole number between 1 and 1,000,000.";
  }
  if (values.studentCount.trim()) {
    const count = Number(values.studentCount);
    if (!Number.isSafeInteger(count) || count < 1 || count > 1_000_000) {
      errors.studentCount = "Enter a whole number between 1 and 1,000,000.";
    }
  }
  if (values.demoDate && values.demoDate < localDateValue()) {
    errors.demoDate = "Choose a date from today onwards.";
  }
  if (values.message.trim() && values.message.trim().length < 5) {
    errors.message = "Tell us a little more, or leave this blank.";
  }
  return errors;
}

const FIELDS: {
  name: Field;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  span?: boolean;
  hint?: string;
  autoComplete?: string;
  maxLength?: number;
}[] = [
  { name: "schoolName", label: "School name", placeholder: "Enter your school's name", required: true, span: true, maxLength: 160 },
  { name: "contactName", label: "Contact person", placeholder: "Your full name", required: true, autoComplete: "name", maxLength: 160 },
  { name: "designation", label: "Designation", placeholder: "Principal / Owner / Coordinator", maxLength: 120 },
  { name: "email", label: "Email address", type: "email", placeholder: "you@school.edu", required: true, autoComplete: "email", maxLength: 200 },
  { name: "phone", label: "Phone number", type: "tel", placeholder: "Your contact number", required: true, autoComplete: "tel", maxLength: 30 },
  { name: "city", label: "City", placeholder: "Your school city", required: true, maxLength: 120 },
  { name: "studentCount", label: "Approximate student count", type: "number", placeholder: "Optional", hint: "A rough estimate is enough", maxLength: 7 },
  { name: "demoDate", label: "Preferred demo date", type: "date" },
  { name: "message", label: "What would you like to discuss?", placeholder: "Tell us what matters most to your school…", span: true, maxLength: 2000 },
];

export function EnquiryForm() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [formMessage, setFormMessage] = useState("");
  const [reference, setReference] = useState<string | null>(null);
  const [submittedSchool, setSubmittedSchool] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const feedbackRef = useRef<HTMLDivElement | null>(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (status === "error" && feedbackRef.current) {
      feedbackRef.current.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
    }
  }, [status, reduce]);

  function updateField(name: Field, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status === "error") setStatus("idle");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const clientErrors: FormErrors = validate(values);
    if (!privacyConsent) {
      clientErrors.privacyConsent = "Please agree to the privacy notice before submitting.";
    }
    setErrors(clientErrors);
    setFormMessage("");

    if (Object.keys(clientErrors).length > 0) {
      setStatus("error");
      setFormMessage("Please review the highlighted fields.");
      return;
    }

    // A filled honeypot is treated as a successful no-op, without storing bot data.
    if (honeypot.trim()) {
      setSubmittedSchool(values.schoolName.trim());
      setReference(null);
      setStatus("success");
      setValues(EMPTY);
      setPrivacyConsent(false);
      setHoneypot("");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");

    try {
      const db = getFirebaseFirestore();
      const docRef = await addDoc(collection(db, "school_enquiries"), {
        schoolName: values.schoolName.trim(),
        contactName: values.contactName.trim(),
        designation: values.designation.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        city: values.city.trim(),
        studentCount: values.studentCount.trim() ? Number(values.studentCount.trim()) : null,
        message: values.message.trim(),
        demoDate: values.demoDate,
        source: "maharshi-website",
        status: "new",
        privacyConsent: true,
        privacyConsentAt: serverTimestamp(),
        createdAt: serverTimestamp(),
      });

      setReference(docRef.id.slice(-8).toUpperCase());
      setSubmittedSchool(values.schoolName.trim());
      setStatus("success");
      setValues(EMPTY);
      setPrivacyConsent(false);
      setHoneypot("");
    } catch (error) {
      console.error("MAHARSHI enquiry could not be saved to Firestore.", error);
      const code = typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code ?? "")
        : "";

      if (code.includes("permission-denied")) {
        setFormMessage("We could not accept the enquiry yet. The website administrator needs to publish the Firestore security rules. Please try again shortly.");
      } else if (code.includes("unavailable") || code.includes("network")) {
        setFormMessage("The connection is temporarily unavailable. Please check your internet connection and try again.");
      } else {
        setFormMessage("We couldn't submit your enquiry right now. Please try again in a moment.");
      }
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  function resetForm() {
    setStatus("idle");
    setFormMessage("");
    setReference(null);
    setSubmittedSchool("");
    setErrors({});
  }

  if (status === "success") {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl border border-[#b9a7ff]/45 bg-[linear-gradient(135deg,rgba(245,242,255,.98),rgba(255,255,255,.96)_55%,rgba(235,246,255,.96))] p-8 shadow-[0_22px_70px_rgba(70,52,150,.10)] md:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#c7b7ff]/25 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <motion.span
            initial={reduce ? false : { scale: 0.65, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.08 }}
            className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#7655ef] to-[#3922a7] text-white shadow-[0_12px_28px_rgba(93,63,205,.28)]"
          >
            <motion.svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <motion.path
                d="M5 12.5L10 17.5L19 7"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
              />
            </motion.svg>
          </motion.span>
          <p className="mt-6 text-[12px] font-bold uppercase tracking-[.18em] text-[#6246cb]">Enquiry successfully submitted</p>
          <h3 className="mt-2 max-w-2xl text-[28px] leading-tight text-ink md:text-[34px]">
            Thank you{submittedSchool ? `, ${submittedSchool}` : ""}!
            <span className="block text-[#6348ce]">Our team will contact you.</span>
          </h3>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate md:text-[16px]">
            We’ve received your school enquiry. The MAHARSHI team will review the details and get in touch using the email address or phone number you provided.
          </p>
          {reference && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d7cdfb] bg-white/80 px-4 py-2 text-[13px] text-slate">
              Reference ID <span className="font-bold tracking-[.08em] text-ink">{reference}</span>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full bg-gradient-to-r from-[#6d4be8] to-[#4329b8] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_8px_22px_rgba(85,58,190,.22)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Submit another enquiry
            </button>
            <Link href="/platform" className="rounded-full border border-[#cfc4f5] bg-white/85 px-6 py-3 text-[14.5px] font-semibold text-ink transition-colors duration-300 hover:border-[#7655ef] hover:text-[#5435c6]">
              Explore the platform
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative">
      <div className="pointer-events-none absolute -left-[10000px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company-website">Leave this field empty</label>
        <input
          id="company-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {status === "error" && formMessage && (
        <div ref={feedbackRef} role="alert" className="mb-7 rounded-lg border border-[#c0392b]/35 bg-[#c0392b]/[0.07] px-5 py-4 text-[15px] leading-relaxed text-[#8c2b21]">
          {formMessage}
        </div>
      )}

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {FIELDS.map((field) => {
          const error = errors[field.name];
          const describedBy = [field.hint ? `${field.name}-hint` : null, error ? `${field.name}-error` : null]
            .filter(Boolean)
            .join(" ") || undefined;

          return (
            <div key={field.name} className={field.span ? "sm:col-span-2" : ""}>
              <label htmlFor={field.name} className="eyebrow flex items-baseline gap-2 text-slate">
                {field.label}
                {!field.required && <span className="text-slate normal-case tracking-normal">(optional)</span>}
                {field.required && <span className="text-navy" aria-hidden="true">*</span>}
              </label>
              {field.name === "message" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  rows={4}
                  maxLength={field.maxLength}
                  value={values[field.name]}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={describedBy}
                  disabled={status === "submitting"}
                  onChange={(event) => updateField(field.name, event.target.value)}
                  className={`mt-2.5 w-full resize-y rounded-md border-b bg-white/60 px-4 py-3 text-[16px] text-ink outline-none transition-colors duration-300 placeholder:text-slate/75 disabled:opacity-60 ${error ? "border-[#c0392b]" : "border-ink/20 focus:border-navy"}`}
                />
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type ?? "text"}
                  inputMode={field.name === "studentCount" ? "numeric" : undefined}
                  min={field.name === "studentCount" ? 1 : field.name === "demoDate" ? localDateValue() : undefined}
                  max={field.name === "studentCount" ? 1_000_000 : undefined}
                  step={field.name === "studentCount" ? 1 : undefined}
                  maxLength={field.type === "number" ? undefined : field.maxLength}
                  autoComplete={field.autoComplete}
                  required={field.required}
                  value={values[field.name]}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={describedBy}
                  disabled={status === "submitting"}
                  onChange={(event) => updateField(field.name, event.target.value)}
                  className={`mt-2.5 w-full rounded-md border-b bg-white/60 px-4 py-3 text-[16px] text-ink outline-none transition-colors duration-300 placeholder:text-slate/75 disabled:opacity-60 ${error ? "border-[#c0392b]" : "border-ink/20 focus:border-navy"}`}
                />
              )}
              {field.hint && !error && <p id={`${field.name}-hint`} className="mt-1.5 text-[13px] text-slate">{field.hint}</p>}
              {error && <p id={`${field.name}-error`} className="mt-1.5 text-[13.5px] font-medium text-[#c0392b]">{error}</p>}
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-lg border border-rule bg-white/55 p-4">
        <div className="flex items-start gap-3">
          <input
            id="privacy-consent"
            name="privacyConsent"
            type="checkbox"
            checked={privacyConsent}
            disabled={status === "submitting"}
            onChange={(event) => {
              setPrivacyConsent(event.target.checked);
              setErrors((current) => ({ ...current, privacyConsent: undefined }));
            }}
            className="mt-1 h-4 w-4 shrink-0 accent-[#6444d1]"
            aria-describedby={errors.privacyConsent ? "privacy-consent-error" : undefined}
          />
          <label htmlFor="privacy-consent" className="text-[13.5px] leading-relaxed text-slate">
            I agree that MAHARSHI may use the details above to respond to this enquiry. I have read the{" "}
            <Link href="/security#privacy" className="font-semibold text-navy underline underline-offset-2">Privacy Policy</Link>.
          </label>
        </div>
        {errors.privacyConsent && <p id="privacy-consent-error" className="mt-2 text-[13.5px] font-medium text-[#c0392b]">{errors.privacyConsent}</p>}
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-rule pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[13.5px] leading-relaxed text-slate">
          Your details are used to respond to this request. Please do not include sensitive student records in this form.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group relative inline-flex min-w-[190px] items-center justify-center gap-2.5 overflow-hidden rounded-full bg-amber px-8 py-3.5 text-[15px] font-semibold text-ink transition-transform duration-300 ease-settle hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          <span className="absolute inset-0 -translate-x-full bg-ink/15 transition-transform duration-500 ease-settle group-hover:translate-x-0" aria-hidden="true" />
          {status === "submitting" ? (
            <><span className="relative h-4 w-4 animate-spin rounded-full border-2 border-ink/25 border-t-ink" aria-hidden="true" /><span className="relative">Submitting enquiry…</span></>
          ) : (
            <><span className="relative">Request a demo</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="relative transition-transform duration-300 group-hover:translate-x-1"><path d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5" stroke="currentColor" strokeWidth="1.6" /></svg></>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{status === "submitting" ? "Submitting your enquiry" : ""}</p>
    </form>
  );
}
