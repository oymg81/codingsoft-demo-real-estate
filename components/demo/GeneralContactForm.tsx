"use client";

import { useRef, useState } from "react";
import type { DemoBrandingConfig, GeneralContactInput } from "@/lib/demo/types";
import { validateGeneralContactForm } from "@/lib/demo/validation";
import DemoSuccessNotice from "./DemoSuccessNotice";

interface GeneralContactFormProps {
  branding: DemoBrandingConfig;
}

const INITIAL_CONTACT: GeneralContactInput = {
  name: "",
  email: "",
  phone: "",
  inquiryTopic: "",
  message: "",
};

const TOPICS = [
  "Buying a Home in Southern California",
  "Selling & Market Analysis Consultation",
  "Neighborhood & Relocation Guidance",
  "Private Tour Scheduling",
  "General Real Estate Question",
];

export default function GeneralContactForm({
  branding,
}: GeneralContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<GeneralContactInput>(INITIAL_CONTACT);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange = (
    field: keyof GeneralContactInput,
    value: string
  ) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (errors[field]) {
      const check = validateGeneralContactForm(next);
      setErrors((prev) => {
        const updated = { ...prev };
        if (check.errors[field]) {
          updated[field] = check.errors[field];
        } else {
          delete updated[field];
        }
        return updated;
      });
    }
  };

  const handleBlur = (field: keyof GeneralContactInput) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const check = validateGeneralContactForm(form);
    setErrors((prev) => {
      const updated = { ...prev };
      if (check.errors[field]) {
        updated[field] = check.errors[field];
      } else {
        delete updated[field];
      }
      return updated;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateGeneralContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setTouched({
        name: true,
        email: true,
        phone: true,
        inquiryTopic: true,
        message: true,
      });
      const firstErrorKey = Object.keys(result.errors)[0];
      const firstField = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstErrorKey}"]`
      );
      firstField?.focus();
      return;
    }

    setSubmitted(true);
    setForm(INITIAL_CONTACT);
    setErrors({});
    setTouched({});
  };

  const fieldCls = (field: string) =>
    `w-full min-h-[48px] bg-[#FAF8F4] border px-3.5 py-2.5 text-base sm:text-sm text-[#1F1C1A] placeholder-[#766C63] focus:bg-white transition-colors duration-200 ${
      errors[field] && touched[field]
        ? "border-[#A62626]"
        : "border-[#C9BFAF] focus:border-[#876324]"
    }`;

  if (submitted) {
    return (
      <DemoSuccessNotice
        heading="Demo Contact Message Simulated"
        summary="In a live realtor implementation, this inquiry would be delivered to your preferred email and CRM pipeline with automated lead routing."
        explanation="This interaction is simulated locally in your browser to demonstrate client contact capture."
        commercialCtaUrl={branding.commercialCtaUrl}
        commercialCtaLabel={branding.commercialCtaLabel}
        onReset={() => setSubmitted(false)}
        resetLabel="Send Another Demo Message"
      />
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="bg-white border border-[#DDD5C7] p-6 sm:p-9 space-y-5"
    >
      <div className="border-b border-[#ECE6DC] pb-4">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-1">
          Simulated Client Inquiry
        </p>
        <h2
          id="contact-form-heading"
          className="font-serif text-3xl text-[#1F1C1A]"
        >
          Send a Demo Message
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
          >
            Full Name <span aria-hidden="true" className="text-[#A62626]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(errors.name && touched.name)}
            aria-describedby={
              errors.name && touched.name ? "contact-name-error" : undefined
            }
            placeholder="Morgan Ellis"
            className={fieldCls("name")}
          />
          {errors.name && touched.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 text-xs text-[#A62626] font-medium"
            >
              ! {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
          >
            Email Address{" "}
            <span aria-hidden="true" className="text-[#A62626]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={form.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(errors.email && touched.email)}
            aria-describedby={
              errors.email && touched.email ? "contact-email-error" : undefined
            }
            placeholder="morgan@example.com"
            className={fieldCls("email")}
          />
          {errors.email && touched.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs text-[#A62626] font-medium"
            >
              ! {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
          >
            Phone Number (Optional)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            aria-invalid={Boolean(errors.phone && touched.phone)}
            aria-describedby={
              errors.phone && touched.phone ? "contact-phone-error" : undefined
            }
            placeholder="(949) 555-0162"
            className={fieldCls("phone")}
          />
          {errors.phone && touched.phone && (
            <p
              id="contact-phone-error"
              className="mt-1.5 text-xs text-[#A62626] font-medium"
            >
              ! {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
          >
            Topic <span aria-hidden="true" className="text-[#A62626]">*</span>
          </label>
          <select
            id="contact-topic"
            name="inquiryTopic"
            required
            value={form.inquiryTopic}
            onChange={(e) => handleFieldChange("inquiryTopic", e.target.value)}
            onBlur={() => handleBlur("inquiryTopic")}
            aria-invalid={Boolean(errors.inquiryTopic && touched.inquiryTopic)}
            aria-describedby={
              errors.inquiryTopic && touched.inquiryTopic
                ? "contact-topic-error"
                : undefined
            }
            className={fieldCls("inquiryTopic")}
          >
            <option value="">Choose a topic</option>
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          {errors.inquiryTopic && touched.inquiryTopic && (
            <p
              id="contact-topic-error"
              className="mt-1.5 text-xs text-[#A62626] font-medium"
            >
              ! {errors.inquiryTopic}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
        >
          Message <span aria-hidden="true" className="text-[#A62626]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(errors.message && touched.message)}
          aria-describedby={
            errors.message && touched.message
              ? "contact-message-error"
              : undefined
          }
          placeholder="Tell us how we can assist with your Southern California real estate goals..."
          className={`${fieldCls("message")} min-h-[116px]`}
        />
        {errors.message && touched.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs text-[#A62626] font-medium"
          >
            ! {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        data-testid="contact-form-submit"
        className="w-full sm:w-auto min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.2em] uppercase px-9 py-4 transition-colors duration-200 cursor-pointer"
      >
        Simulate Inquiry Submission
      </button>

      <p className="text-xs text-[#544C45] leading-relaxed">
        Demo form only — nothing is transmitted, stored, or emailed. For a real
        website inquiry with CodingSoft Technology, use the &ldquo;Get a Website
        Like This&rdquo; button.
      </p>
    </form>
  );
}
