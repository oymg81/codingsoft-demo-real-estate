"use client";

import { useRef, useState } from "react";
import type { DemoBrandingConfig, PropertyInquiryInput } from "@/lib/demo/types";
import { validatePropertyInquiryForm } from "@/lib/demo/validation";
import DemoSuccessNotice from "./DemoSuccessNotice";

interface PropertyInquiryPanelProps {
  propertyTitle: string;
  propertyCity: string;
  branding: DemoBrandingConfig;
}

const INITIAL_TOUR_STATE: PropertyInquiryInput = {
  mode: "tour",
  name: "",
  email: "",
  phone: "",
  preferredDate: "",
  preferredTime: "Afternoon (1:00 PM – 4:00 PM)",
  message: "",
};

const TIME_SLOTS = [
  "Morning (9:30 AM – 12:00 PM)",
  "Afternoon (1:00 PM – 4:00 PM)",
  "Late Afternoon (4:00 PM – 6:30 PM)",
  "Virtual Video Walkthrough",
];

export default function PropertyInquiryPanel({
  propertyTitle,
  propertyCity,
  branding,
}: PropertyInquiryPanelProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<PropertyInquiryInput>(INITIAL_TOUR_STATE);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMode, setSubmittedMode] = useState<"tour" | "info" | null>(
    null
  );

  const switchMode = (nextMode: "tour" | "info") => {
    setSubmittedMode(null);
    setErrors({});
    setTouched({});
    setForm((prev) => ({
      ...prev,
      mode: nextMode,
    }));
  };

  const handleFieldChange = (
    field: keyof PropertyInquiryInput,
    value: string
  ) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (errors[field]) {
      const check = validatePropertyInquiryForm(next);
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

  const handleBlur = (field: keyof PropertyInquiryInput) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const check = validatePropertyInquiryForm(form);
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
    const result = validatePropertyInquiryForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setTouched({
        name: true,
        email: true,
        phone: true,
        preferredDate: true,
        message: true,
      });
      const firstErrorKey = Object.keys(result.errors)[0];
      const firstField = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstErrorKey}"]`
      );
      firstField?.focus();
      return;
    }

    const currentMode = form.mode;
    setSubmittedMode(currentMode);
    setForm({ ...INITIAL_TOUR_STATE, mode: currentMode });
    setErrors({});
    setTouched({});
  };

  const inputCls = (field: string) =>
    `w-full min-h-[48px] bg-[#FAF8F4] border px-3.5 py-2.5 text-base sm:text-sm text-[#1F1C1A] placeholder-[#766C63] focus:bg-white transition-colors duration-200 ${
      errors[field] && touched[field]
        ? "border-[#A62626]"
        : "border-[#C9BFAF] focus:border-[#876324]"
    }`;

  return (
    <aside
      aria-labelledby="property-inquiry-heading"
      className="bg-white border border-[#DDD5C7] p-6 sm:p-7"
    >
      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] mb-1">
        Demo Client Interaction
      </p>
      <h2
        id="property-inquiry-heading"
        className="font-serif text-2xl text-[#1F1C1A] mb-4"
      >
        Connect About This Residence
      </h2>

      {/* Mode Tabs */}
      <div
        role="tablist"
        aria-label="Inquiry type"
        className="grid grid-cols-2 border border-[#DDD5C7] mb-6"
      >
        <button
          type="button"
          role="tab"
          id="tab-schedule-tour"
          aria-selected={form.mode === "tour"}
          aria-controls="property-inquiry-panel"
          onClick={() => switchMode("tour")}
          className={`min-h-[44px] px-3 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer ${
            form.mode === "tour"
              ? "bg-[#1F1C1A] text-[#FAF8F4]"
              : "bg-[#FAF8F4] text-[#3D3732] hover:bg-[#F2EDE4]"
          }`}
        >
          Schedule a Tour
        </button>
        <button
          type="button"
          role="tab"
          id="tab-request-info"
          aria-selected={form.mode === "info"}
          aria-controls="property-inquiry-panel"
          onClick={() => switchMode("info")}
          className={`min-h-[44px] px-3 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer ${
            form.mode === "info"
              ? "bg-[#1F1C1A] text-[#FAF8F4]"
              : "bg-[#FAF8F4] text-[#3D3732] hover:bg-[#F2EDE4]"
          }`}
        >
          Request Information
        </button>
      </div>

      <div
        id="property-inquiry-panel"
        role="tabpanel"
        aria-labelledby={
          form.mode === "tour" ? "tab-schedule-tour" : "tab-request-info"
        }
      >
        {submittedMode ? (
          <DemoSuccessNotice
            heading={
              submittedMode === "tour"
                ? "Demo Tour Request Simulated"
                : "Demo Information Request Simulated"
            }
            summary={
              submittedMode === "tour"
                ? `In a live realtor website, your tour request for ${propertyTitle} (${propertyCity}) would be routed directly to the listing advisor's calendar and CRM.`
                : `In a live realtor website, your question regarding ${propertyTitle} (${propertyCity}) would trigger an instant inquiry alert for the agent.`
            }
            explanation="This interactive form demonstrates client-side validation and confirmation flows for prospective real estate agents."
            commercialCtaUrl={branding.commercialCtaUrl}
            commercialCtaLabel={branding.commercialCtaLabel}
            onReset={() => setSubmittedMode(null)}
            resetLabel="Reset Demo Form"
          />
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="property-inquiry-heading"
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="inquiry-name"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
              >
                Full Name <span aria-hidden="true" className="text-[#A62626]">*</span>
              </label>
              <input
                id="inquiry-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                aria-invalid={Boolean(errors.name && touched.name)}
                aria-describedby={
                  errors.name && touched.name ? "inquiry-name-error" : undefined
                }
                placeholder="Alex Morgan"
                className={inputCls("name")}
              />
              {errors.name && touched.name && (
                <p
                  id="inquiry-name-error"
                  className="mt-1.5 text-xs text-[#A62626] font-medium"
                >
                  ! {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-email"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
              >
                Email Address <span aria-hidden="true" className="text-[#A62626]">*</span>
              </label>
              <input
                id="inquiry-email"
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
                  errors.email && touched.email
                    ? "inquiry-email-error"
                    : undefined
                }
                placeholder="alex@example.com"
                className={inputCls("email")}
              />
              {errors.email && touched.email && (
                <p
                  id="inquiry-email-error"
                  className="mt-1.5 text-xs text-[#A62626] font-medium"
                >
                  ! {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-phone"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
              >
                Phone Number (Optional)
              </label>
              <input
                id="inquiry-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                aria-invalid={Boolean(errors.phone && touched.phone)}
                aria-describedby={
                  errors.phone && touched.phone
                    ? "inquiry-phone-error"
                    : undefined
                }
                placeholder="(949) 555-0199"
                className={inputCls("phone")}
              />
              {errors.phone && touched.phone && (
                <p
                  id="inquiry-phone-error"
                  className="mt-1.5 text-xs text-[#A62626] font-medium"
                >
                  ! {errors.phone}
                </p>
              )}
            </div>

            {form.mode === "tour" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
                  >
                    Preferred Date{" "}
                    <span aria-hidden="true" className="text-[#A62626]">*</span>
                  </label>
                  <input
                    id="inquiry-date"
                    name="preferredDate"
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) =>
                      handleFieldChange("preferredDate", e.target.value)
                    }
                    onBlur={() => handleBlur("preferredDate")}
                    aria-invalid={Boolean(
                      errors.preferredDate && touched.preferredDate
                    )}
                    aria-describedby={
                      errors.preferredDate && touched.preferredDate
                        ? "inquiry-date-error"
                        : undefined
                    }
                    className={inputCls("preferredDate")}
                  />
                  {errors.preferredDate && touched.preferredDate && (
                    <p
                      id="inquiry-date-error"
                      className="mt-1.5 text-xs text-[#A62626] font-medium"
                    >
                      ! {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-time"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
                  >
                    Preferred Time
                  </label>
                  <select
                    id="inquiry-time"
                    name="preferredTime"
                    value={form.preferredTime}
                    onChange={(e) =>
                      handleFieldChange("preferredTime", e.target.value)
                    }
                    className={inputCls("preferredTime")}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
              >
                {form.mode === "info" ? (
                  <>
                    Your Question{" "}
                    <span aria-hidden="true" className="text-[#A62626]">*</span>
                  </>
                ) : (
                  "Tour Notes (Optional)"
                )}
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={3}
                required={form.mode === "info"}
                value={form.message}
                onChange={(e) => handleFieldChange("message", e.target.value)}
                onBlur={() => handleBlur("message")}
                aria-invalid={Boolean(errors.message && touched.message)}
                aria-describedby={
                  errors.message && touched.message
                    ? "inquiry-message-error"
                    : undefined
                }
                placeholder={
                  form.mode === "info"
                    ? "Ask about architectural features, lot size, or neighborhood details..."
                    : "Let us know if you prefer an in-person or video tour..."
                }
                className={`${inputCls("message")} min-h-[96px]`}
              />
              {errors.message && touched.message && (
                <p
                  id="inquiry-message-error"
                  className="mt-1.5 text-xs text-[#A62626] font-medium"
                >
                  ! {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              data-testid="property-inquiry-submit"
              className="w-full min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.2em] uppercase px-6 py-4 transition-colors duration-200 cursor-pointer"
            >
              {form.mode === "tour"
                ? "Simulate Tour Request"
                : "Simulate Information Request"}
            </button>

            <p className="text-[11px] text-[#544C45] leading-relaxed">
              Demo interaction only — entries are validated locally in your
              browser and are never transmitted, stored, or emailed.
            </p>
          </form>
        )}
      </div>
    </aside>
  );
}
