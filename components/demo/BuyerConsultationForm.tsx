"use client";

import { useRef, useState } from "react";
import type {
  BuyerConsultationInput,
  DemoBrandingConfig,
  PropertyType,
} from "@/lib/demo/types";
import { validateBuyerConsultationForm } from "@/lib/demo/validation";
import DemoSuccessNotice from "./DemoSuccessNotice";

interface BuyerConsultationFormProps {
  branding: DemoBrandingConfig;
  cities: string[];
  propertyTypes: PropertyType[];
}

const INITIAL_BUYER: BuyerConsultationInput = {
  preferredCities: [],
  budgetRange: "",
  bedrooms: "",
  bathrooms: "",
  propertyType: "",
  purchaseTimeline: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

const BUDGET_RANGES = [
  "Under $1,000,000",
  "$1,000,000 – $1,500,000",
  "$1,500,000 – $2,500,000",
  "$2,500,000 – $4,000,000",
  "$4,000,000+",
];

const PURCHASE_TIMELINES = [
  "Ready Now (0 – 30 Days)",
  "1 – 3 Months",
  "3 – 6 Months",
  "6 – 12 Months",
  "Researching Neighborhoods",
];

export default function BuyerConsultationForm({
  branding,
  cities,
  propertyTypes,
}: BuyerConsultationFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<BuyerConsultationInput>(INITIAL_BUYER);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const syncFieldError = (
    next: BuyerConsultationInput,
    field: keyof BuyerConsultationInput
  ) => {
    const check = validateBuyerConsultationForm(next);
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

  const toggleCity = (city: string) => {
    const exists = form.preferredCities.includes(city);
    const nextCities = exists
      ? form.preferredCities.filter((item) => item !== city)
      : [...form.preferredCities, city];
    const next = { ...form, preferredCities: nextCities };
    setForm(next);
    setTouched((prev) => ({ ...prev, preferredCities: true }));
    syncFieldError(next, "preferredCities");
  };

  const handleFieldChange = (
    field: Exclude<keyof BuyerConsultationInput, "preferredCities">,
    value: string
  ) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (errors[field]) {
      syncFieldError(next, field);
    }
  };

  const handleBlur = (
    field: Exclude<keyof BuyerConsultationInput, "preferredCities">
  ) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    syncFieldError(form, field);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateBuyerConsultationForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setTouched({
        preferredCities: true,
        budgetRange: true,
        bedrooms: true,
        bathrooms: true,
        propertyType: true,
        purchaseTimeline: true,
        name: true,
        email: true,
        phone: true,
      });
      const firstErrorKey = Object.keys(result.errors)[0];
      if (firstErrorKey === "preferredCities") {
        const firstCheckbox = formRef.current?.querySelector<HTMLElement>(
          'input[name="preferredCities"]'
        );
        firstCheckbox?.focus();
      } else {
        const firstField = formRef.current?.querySelector<HTMLElement>(
          `[name="${firstErrorKey}"]`
        );
        firstField?.focus();
      }
      return;
    }

    setSubmitted(true);
    setForm(INITIAL_BUYER);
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
        heading="Demo Buyer Consultation Simulated"
        summary="In a live realtor website, your preferred cities, budget criteria, and timeline would be captured into the agent's CRM to curate private alerts and tour itineraries."
        explanation="This interaction is a front-end demonstration designed by CodingSoft Technology to show how buyer consultation intake works."
        commercialCtaUrl={branding.commercialCtaUrl}
        commercialCtaLabel={branding.commercialCtaLabel}
        onReset={() => setSubmitted(false)}
        resetLabel="Start Another Demo Consultation"
      />
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="buyer-form-heading"
      className="bg-white border border-[#DDD5C7] p-6 sm:p-9 space-y-6"
    >
      <div className="border-b border-[#ECE6DC] pb-5">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-1">
          Simulated Buyer Consultation
        </p>
        <h2
          id="buyer-form-heading"
          className="font-serif text-3xl text-[#1F1C1A]"
        >
          Share Your Home Search Criteria
        </h2>
        <p className="text-sm text-[#544C45] mt-2 leading-relaxed">
          Select your preferred Southern California communities, target budget,
          and timing to preview a structured buyer consultation flow.
        </p>
      </div>

      {/* Preferred Cities Multi-Select */}
      <fieldset
        aria-describedby={
          errors.preferredCities && touched.preferredCities
            ? "buyer-cities-error"
            : undefined
        }
        className="space-y-3"
      >
        <legend className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3D3732] mb-1">
          Preferred Cities{" "}
          <span aria-hidden="true" className="text-[#A62626]">*</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {cities.map((city) => {
            const checked = form.preferredCities.includes(city);
            const checkboxId = `buyer-city-${city.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <div key={city}>
                <input
                  id={checkboxId}
                  name="preferredCities"
                  type="checkbox"
                  value={city}
                  checked={checked}
                  onChange={() => toggleCity(city)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={checkboxId}
                  className={`flex items-center gap-2 min-h-[44px] px-3 py-2 border text-xs font-medium cursor-pointer transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-[#C8A15A] peer-focus-visible:outline-offset-2 ${
                    checked
                      ? "bg-[#1F1C1A] border-[#1F1C1A] text-[#FAF8F4]"
                      : "bg-[#FAF8F4] border-[#C9BFAF] text-[#1F1C1A] hover:border-[#876324]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 flex items-center justify-center border text-[10px] ${
                      checked
                        ? "border-[#E3C78B] bg-[#C8A15A] text-[#1F1C1A]"
                        : "border-[#8C8177] bg-white"
                    }`}
                  >
                    {checked ? "✓" : ""}
                  </span>
                  <span>{city}</span>
                </label>
              </div>
            );
          })}
        </div>
        {errors.preferredCities && touched.preferredCities && (
          <p
            id="buyer-cities-error"
            className="text-xs text-[#A62626] font-medium"
          >
            ! {errors.preferredCities}
          </p>
        )}
      </fieldset>

      {/* Home Criteria */}
      <fieldset className="space-y-4 pt-2 border-t border-[#ECE6DC]">
        <legend className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] pt-3">
          Home Specifications
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="buyer-budget"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Budget Range{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="buyer-budget"
              name="budgetRange"
              required
              value={form.budgetRange}
              onChange={(e) => handleFieldChange("budgetRange", e.target.value)}
              onBlur={() => handleBlur("budgetRange")}
              aria-invalid={Boolean(errors.budgetRange && touched.budgetRange)}
              aria-describedby={
                errors.budgetRange && touched.budgetRange
                  ? "buyer-budget-error"
                  : undefined
              }
              className={fieldCls("budgetRange")}
            >
              <option value="">Select budget</option>
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            {errors.budgetRange && touched.budgetRange && (
              <p
                id="buyer-budget-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.budgetRange}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="buyer-type"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Property Type{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="buyer-type"
              name="propertyType"
              required
              value={form.propertyType}
              onChange={(e) =>
                handleFieldChange("propertyType", e.target.value)
              }
              onBlur={() => handleBlur("propertyType")}
              aria-invalid={Boolean(
                errors.propertyType && touched.propertyType
              )}
              aria-describedby={
                errors.propertyType && touched.propertyType
                  ? "buyer-type-error"
                  : undefined
              }
              className={fieldCls("propertyType")}
            >
              <option value="">Select property type</option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.propertyType && touched.propertyType && (
              <p
                id="buyer-type-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.propertyType}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="buyer-timeline"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Purchase Timeline{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="buyer-timeline"
              name="purchaseTimeline"
              required
              value={form.purchaseTimeline}
              onChange={(e) =>
                handleFieldChange("purchaseTimeline", e.target.value)
              }
              onBlur={() => handleBlur("purchaseTimeline")}
              aria-invalid={Boolean(
                errors.purchaseTimeline && touched.purchaseTimeline
              )}
              aria-describedby={
                errors.purchaseTimeline && touched.purchaseTimeline
                  ? "buyer-timeline-error"
                  : undefined
              }
              className={fieldCls("purchaseTimeline")}
            >
              <option value="">Select timeline</option>
              {PURCHASE_TIMELINES.map((timeline) => (
                <option key={timeline} value={timeline}>
                  {timeline}
                </option>
              ))}
            </select>
            {errors.purchaseTimeline && touched.purchaseTimeline && (
              <p
                id="buyer-timeline-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.purchaseTimeline}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="buyer-bedrooms"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Minimum Bedrooms{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="buyer-bedrooms"
              name="bedrooms"
              required
              value={form.bedrooms}
              onChange={(e) => handleFieldChange("bedrooms", e.target.value)}
              onBlur={() => handleBlur("bedrooms")}
              aria-invalid={Boolean(errors.bedrooms && touched.bedrooms)}
              aria-describedby={
                errors.bedrooms && touched.bedrooms
                  ? "buyer-bedrooms-error"
                  : undefined
              }
              className={fieldCls("bedrooms")}
            >
              <option value="">Select minimum beds</option>
              {["2+", "3+", "4+", "5+"].map((count) => (
                <option key={count} value={count}>
                  {count} Bedrooms
                </option>
              ))}
            </select>
            {errors.bedrooms && touched.bedrooms && (
              <p
                id="buyer-bedrooms-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.bedrooms}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="buyer-bathrooms"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Minimum Bathrooms{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="buyer-bathrooms"
              name="bathrooms"
              required
              value={form.bathrooms}
              onChange={(e) => handleFieldChange("bathrooms", e.target.value)}
              onBlur={() => handleBlur("bathrooms")}
              aria-invalid={Boolean(errors.bathrooms && touched.bathrooms)}
              aria-describedby={
                errors.bathrooms && touched.bathrooms
                  ? "buyer-bathrooms-error"
                  : undefined
              }
              className={fieldCls("bathrooms")}
            >
              <option value="">Select minimum baths</option>
              {["2+", "2.5+", "3+", "4+"].map((count) => (
                <option key={count} value={count}>
                  {count} Bathrooms
                </option>
              ))}
            </select>
            {errors.bathrooms && touched.bathrooms && (
              <p
                id="buyer-bathrooms-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.bathrooms}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Contact Information */}
      <fieldset className="space-y-4 pt-2 border-t border-[#ECE6DC]">
        <legend className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] pt-3">
          Contact Information (Demo Only)
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="buyer-name"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Full Name{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <input
              id="buyer-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={Boolean(errors.name && touched.name)}
              aria-describedby={
                errors.name && touched.name ? "buyer-name-error" : undefined
              }
              placeholder="Casey Rivera"
              className={fieldCls("name")}
            />
            {errors.name && touched.name && (
              <p
                id="buyer-name-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="buyer-email"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Email Address{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <input
              id="buyer-email"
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
                errors.email && touched.email ? "buyer-email-error" : undefined
              }
              placeholder="casey@example.com"
              className={fieldCls("email")}
            />
            {errors.email && touched.email && (
              <p
                id="buyer-email-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="buyer-phone"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Phone Number{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <input
              id="buyer-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
              onBlur={() => handleBlur("phone")}
              aria-invalid={Boolean(errors.phone && touched.phone)}
              aria-describedby={
                errors.phone && touched.phone ? "buyer-phone-error" : undefined
              }
              placeholder="(714) 555-0184"
              className={fieldCls("phone")}
            />
            {errors.phone && touched.phone && (
              <p
                id="buyer-phone-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="buyer-notes"
            className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
          >
            Lifestyle &amp; Architectural Preferences (Optional)
          </label>
          <textarea
            id="buyer-notes"
            name="notes"
            rows={3}
            value={form.notes}
            onChange={(e) => handleFieldChange("notes", e.target.value)}
            placeholder="e.g., Single-story floor plan, walkable village access, courtyard pool, home office..."
            className={`${fieldCls("notes")} min-h-[96px]`}
          />
        </div>
      </fieldset>

      <div className="pt-2 space-y-3">
        <button
          type="submit"
          data-testid="buyer-form-submit"
          className="w-full sm:w-auto min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.2em] uppercase px-9 py-4 transition-colors duration-200 cursor-pointer"
        >
          Simulate Buyer Consultation Request
        </button>

        <p className="text-xs text-[#544C45] leading-relaxed">
          Interactive demo mode: no personal data is transmitted, stored, or
          sent via email or SMS.
        </p>
      </div>
    </form>
  );
}
