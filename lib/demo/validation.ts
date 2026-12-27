import type {
  BuyerConsultationInput,
  GeneralContactInput,
  PropertyInquiryInput,
  SellerValuationInput,
  ValidationResult,
} from "./types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function validateSellerValuationForm(
  data: SellerValuationInput
): ValidationResult {
  const errors: Record<string, string> = {};

  if (data.propertyAddress.trim().length < 5) {
    errors.propertyAddress =
      "Please enter a street address and city (for example, 1420 Coastal Way, Newport Beach).";
  }

  if (!data.propertyType.trim()) {
    errors.propertyType = "Please select a property type.";
  }

  if (!data.bedrooms.trim()) {
    errors.bedrooms = "Please select the number of bedrooms.";
  }

  if (!data.bathrooms.trim()) {
    errors.bathrooms = "Please select the number of bathrooms.";
  }

  if (!data.sellingTimeline.trim()) {
    errors.sellingTimeline = "Please choose an estimated selling timeline.";
  }

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!isValidPhone(data.phone)) {
    errors.phone = "Please enter a 10-digit phone number.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateBuyerConsultationForm(
  data: BuyerConsultationInput
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.preferredCities.length) {
    errors.preferredCities =
      "Please select at least one preferred Southern California city.";
  }

  if (!data.budgetRange.trim()) {
    errors.budgetRange = "Please select a target budget range.";
  }

  if (!data.bedrooms.trim()) {
    errors.bedrooms = "Please select minimum bedrooms.";
  }

  if (!data.bathrooms.trim()) {
    errors.bathrooms = "Please select minimum bathrooms.";
  }

  if (!data.propertyType.trim()) {
    errors.propertyType = "Please select a preferred property type.";
  }

  if (!data.purchaseTimeline.trim()) {
    errors.purchaseTimeline = "Please select your target purchase timeline.";
  }

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!isValidPhone(data.phone)) {
    errors.phone = "Please enter a 10-digit phone number.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePropertyInquiryForm(
  data: PropertyInquiryInput
): ValidationResult {
  const errors: Record<string, string> = {};

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (data.phone.trim() && !isValidPhone(data.phone)) {
    errors.phone = "Please enter a valid 10-digit phone number or leave blank.";
  }

  if (data.mode === "tour" && !data.preferredDate.trim()) {
    errors.preferredDate = "Please select a preferred tour date.";
  }

  if (data.mode === "info" && data.message.trim().length < 10) {
    errors.message =
      "Please share a short question (at least 10 characters) about this demo property.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateGeneralContactForm(
  data: GeneralContactInput
): ValidationResult {
  const errors: Record<string, string> = {};

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (data.phone.trim() && !isValidPhone(data.phone)) {
    errors.phone = "Please enter a valid 10-digit phone number or leave blank.";
  }

  if (!data.inquiryTopic.trim()) {
    errors.inquiryTopic = "Please choose a topic for your inquiry.";
  }

  if (data.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
