"use client";

import { useRef, useState } from "react";
import type {
  DemoBrandingConfig,
  PropertyType,
  SellerValuationInput,
} from "@/lib/demo/types";
import { validateSellerValuationForm } from "@/lib/demo/validation";
import DemoSuccessNotice from "./DemoSuccessNotice";

interface SellerValuationFormProps {
  branding: DemoBrandingConfig;
  propertyTypes: PropertyType[];
}

const INITIAL_SELLER: SellerValuationInput = {
  propertyAddress: "",
  propertyType: "",
  bedrooms: "",
  bathrooms: "",
  sellingTimeline: "",
  name: "",
  email: "",
  phone: "",
};

const TIMELINES = [
  "Within 30 Days",
  "1 – 3 Months",
  "3 – 6 Months",
  "6 – 12 Months",
  "Just Exploring Current Market Value",
];

export default function SellerValuationForm({
  branding,
  propertyTypes,
}: SellerValuationFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<SellerValuationInput>(INITIAL_SELLER);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange = (
    field: keyof SellerValuationInput,
    value: string
  ) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (errors[field]) {
      const check = validateSellerValuationForm(next);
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

  const handleBlur = (field: keyof SellerValuationInput) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const check = validateSellerValuationForm(form);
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
    const result = validateSellerValuationForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setTouched({
        propertyAddress: true,
        propertyType: true,
        bedrooms: true,
        bathrooms: true,
        sellingTimeline: true,
        name: true,
        email: true,
        phone: true,
      });
      const firstErrorKey = Object.keys(result.errors)[0];
      const firstField = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstErrorKey}"]`
      );
      firstField?.focus();
      return;
    }

    setSubmitted(true);
    setForm(INITIAL_SELLER);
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
        heading="Demo Valuation Request Simulated"
        summary="This demonstration does not generate an automated or fabricated property estimate. In a live realtor website, submitting this form notifies the listing advisor to prepare a personalized Comparative Market Analysis (CMA) based on recent neighborhood sales, architectural upgrades, and current buyer demand."
        explanation="Your sample form entry was validated locally to showcase the homeowner seller intake experience."
        commercialCtaUrl={branding.commercialCtaUrl}
        commercialCtaLabel={branding.commercialCtaLabel}
        onReset={() => setSubmitted(false)}
        resetLabel="Submit Another Sample Request"
      />
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="seller-form-heading"
      className="bg-white border border-[#DDD5C7] p-6 sm:p-9 space-y-6"
    >
      <div className="border-b border-[#ECE6DC] pb-5">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-1">
          Simulated Seller Intake
        </p>
        <h2
          id="seller-form-heading"
          className="font-serif text-3xl text-[#1F1C1A]"
        >
          Request a Personalized Market Analysis
        </h2>
        <p className="text-sm text-[#544C45] mt-2 leading-relaxed">
          We do not generate instant fabricated home price estimates. In a live
          implementation, this request allows a local real estate advisor to
          research recent comparable sales and prepare a tailored market
          analysis.
        </p>
      </div>

      {/* Property Details */}
      <fieldset className="space-y-4">
        <legend className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] mb-2">
          Property Information
        </legend>

        <div>
          <label
            htmlFor="seller-address"
            className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
          >
            Property Address{" "}
            <span aria-hidden="true" className="text-[#A62626]">*</span>
          </label>
          <input
            id="seller-address"
            name="propertyAddress"
            type="text"
            required
            autoComplete="street-address"
            value={form.propertyAddress}
            onChange={(e) => handleFieldChange("propertyAddress", e.target.value)}
            onBlur={() => handleBlur("propertyAddress")}
            aria-invalid={Boolean(
              errors.propertyAddress && touched.propertyAddress
            )}
            aria-describedby={
              errors.propertyAddress && touched.propertyAddress
                ? "seller-address-error"
                : undefined
            }
            placeholder="e.g., 1420 Coastal Vista Dr, Newport Beach, CA 92660"
            className={fieldCls("propertyAddress")}
          />
          {errors.propertyAddress && touched.propertyAddress && (
            <p
              id="seller-address-error"
              className="mt-1.5 text-xs text-[#A62626] font-medium"
            >
              ! {errors.propertyAddress}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="seller-property-type"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Property Type{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="seller-property-type"
              name="propertyType"
              required
              value={form.propertyType}
              onChange={(e) => handleFieldChange("propertyType", e.target.value)}
              onBlur={() => handleBlur("propertyType")}
              aria-invalid={Boolean(
                errors.propertyType && touched.propertyType
              )}
              aria-describedby={
                errors.propertyType && touched.propertyType
                  ? "seller-property-type-error"
                  : undefined
              }
              className={fieldCls("propertyType")}
            >
              <option value="">Select type</option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.propertyType && touched.propertyType && (
              <p
                id="seller-property-type-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.propertyType}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="seller-bedrooms"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Bedrooms{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="seller-bedrooms"
              name="bedrooms"
              required
              value={form.bedrooms}
              onChange={(e) => handleFieldChange("bedrooms", e.target.value)}
              onBlur={() => handleBlur("bedrooms")}
              aria-invalid={Boolean(errors.bedrooms && touched.bedrooms)}
              aria-describedby={
                errors.bedrooms && touched.bedrooms
                  ? "seller-bedrooms-error"
                  : undefined
              }
              className={fieldCls("bedrooms")}
            >
              <option value="">Select</option>
              {["1", "2", "3", "4", "5", "6+"].map((count) => (
                <option key={count} value={count}>
                  {count} {count === "1" ? "Bedroom" : "Bedrooms"}
                </option>
              ))}
            </select>
            {errors.bedrooms && touched.bedrooms && (
              <p
                id="seller-bedrooms-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.bedrooms}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="seller-bathrooms"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Bathrooms{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="seller-bathrooms"
              name="bathrooms"
              required
              value={form.bathrooms}
              onChange={(e) => handleFieldChange("bathrooms", e.target.value)}
              onBlur={() => handleBlur("bathrooms")}
              aria-invalid={Boolean(errors.bathrooms && touched.bathrooms)}
              aria-describedby={
                errors.bathrooms && touched.bathrooms
                  ? "seller-bathrooms-error"
                  : undefined
              }
              className={fieldCls("bathrooms")}
            >
              <option value="">Select</option>
              {["1", "1.5", "2", "2.5", "3", "3.5", "4", "5+"].map((count) => (
                <option key={count} value={count}>
                  {count} {count === "1" ? "Bathroom" : "Bathrooms"}
                </option>
              ))}
            </select>
            {errors.bathrooms && touched.bathrooms && (
              <p
                id="seller-bathrooms-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.bathrooms}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="seller-timeline"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Selling Timeline{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <select
              id="seller-timeline"
              name="sellingTimeline"
              required
              value={form.sellingTimeline}
              onChange={(e) =>
                handleFieldChange("sellingTimeline", e.target.value)
              }
              onBlur={() => handleBlur("sellingTimeline")}
              aria-invalid={Boolean(
                errors.sellingTimeline && touched.sellingTimeline
              )}
              aria-describedby={
                errors.sellingTimeline && touched.sellingTimeline
                  ? "seller-timeline-error"
                  : undefined
              }
              className={fieldCls("sellingTimeline")}
            >
              <option value="">Select timeline</option>
              {TIMELINES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.sellingTimeline && touched.sellingTimeline && (
              <p
                id="seller-timeline-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.sellingTimeline}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Contact Details */}
      <fieldset className="space-y-4 pt-2 border-t border-[#ECE6DC]">
        <legend className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] mb-2 pt-3">
          Homeowner Contact (Demo Only)
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="seller-name"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Full Name{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <input
              id="seller-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={Boolean(errors.name && touched.name)}
              aria-describedby={
                errors.name && touched.name ? "seller-name-error" : undefined
              }
              placeholder="Jordan Taylor"
              className={fieldCls("name")}
            />
            {errors.name && touched.name && (
              <p
                id="seller-name-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="seller-email"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Email Address{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <input
              id="seller-email"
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
                errors.email && touched.email ? "seller-email-error" : undefined
              }
              placeholder="jordan@example.com"
              className={fieldCls("email")}
            />
            {errors.email && touched.email && (
              <p
                id="seller-email-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="seller-phone"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#3D3732] mb-1.5"
            >
              Phone Number{" "}
              <span aria-hidden="true" className="text-[#A62626]">*</span>
            </label>
            <input
              id="seller-phone"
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
                errors.phone && touched.phone ? "seller-phone-error" : undefined
              }
              placeholder="(949) 555-0123"
              className={fieldCls("phone")}
            />
            {errors.phone && touched.phone && (
              <p
                id="seller-phone-error"
                className="mt-1.5 text-xs text-[#A62626] font-medium"
              >
                ! {errors.phone}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      <div className="pt-2 space-y-3">
        <button
          type="submit"
          data-testid="seller-form-submit"
          className="w-full sm:w-auto min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.2em] uppercase px-9 py-4 transition-colors duration-200 cursor-pointer"
        >
          Request Demo Market Analysis
        </button>

        <p className="text-xs text-[#544C45] leading-relaxed">
          Interactive demo mode: no automated valuation is fabricated, and no
          personal data is transmitted, stored, or emailed.
        </p>
      </div>
    </form>
  );
}
