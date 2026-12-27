import test from "node:test";
import assert from "node:assert/strict";
import {
  validateBuyerConsultationForm,
  validateGeneralContactForm,
  validatePropertyInquiryForm,
  validateSellerValuationForm,
} from "../lib/demo/validation";

test("Seller valuation form validates all required fields and accepts valid input", () => {
  const invalid = validateSellerValuationForm({
    propertyAddress: "123",
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    sellingTimeline: "",
    name: "A",
    email: "not-an-email",
    phone: "123",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.propertyAddress);
  assert.ok(invalid.errors.propertyType);
  assert.ok(invalid.errors.bedrooms);
  assert.ok(invalid.errors.bathrooms);
  assert.ok(invalid.errors.sellingTimeline);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);

  const valid = validateSellerValuationForm({
    propertyAddress: "1420 Vista del Mar Terrace, Newport Beach, CA",
    propertyType: "Coastal Residence",
    bedrooms: "4",
    bathrooms: "3.5",
    sellingTimeline: "1 – 3 Months",
    name: "Jordan Taylor",
    email: "jordan@example.com",
    phone: "(949) 555-0123",
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test("Buyer consultation form validates preferred cities, criteria, and contact info", () => {
  const invalid = validateBuyerConsultationForm({
    preferredCities: [],
    budgetRange: "",
    bedrooms: "",
    bathrooms: "",
    propertyType: "",
    purchaseTimeline: "",
    name: "",
    email: "bad@",
    phone: "555",
    notes: "",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.preferredCities);
  assert.ok(invalid.errors.budgetRange);
  assert.ok(invalid.errors.bedrooms);
  assert.ok(invalid.errors.bathrooms);
  assert.ok(invalid.errors.propertyType);
  assert.ok(invalid.errors.purchaseTimeline);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);

  const valid = validateBuyerConsultationForm({
    preferredCities: ["Irvine", "Costa Mesa"],
    budgetRange: "$1,500,000 – $2,500,000",
    bedrooms: "4+",
    bathrooms: "3+",
    propertyType: "Single Family Home",
    purchaseTimeline: "1 – 3 Months",
    name: "Casey Rivera",
    email: "casey@example.com",
    phone: "714-555-0184",
    notes: "Prefer courtyard floor plan",
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test("Property inquiry form validates tour and information modes properly", () => {
  const invalidTour = validatePropertyInquiryForm({
    mode: "tour",
    name: "Alex Morgan",
    email: "alex@example.com",
    phone: "",
    preferredDate: "",
    preferredTime: "Afternoon",
    message: "",
  });
  assert.equal(invalidTour.valid, false);
  assert.ok(invalidTour.errors.preferredDate);

  const validTour = validatePropertyInquiryForm({
    mode: "tour",
    name: "Alex Morgan",
    email: "alex@example.com",
    phone: "",
    preferredDate: "2027-01-15",
    preferredTime: "Afternoon",
    message: "",
  });
  assert.equal(validTour.valid, true);

  const invalidInfo = validatePropertyInquiryForm({
    mode: "info",
    name: "Alex Morgan",
    email: "alex@example.com",
    phone: "1234",
    preferredDate: "",
    preferredTime: "",
    message: "Too short",
  });
  assert.equal(invalidInfo.valid, false);
  assert.ok(invalidInfo.errors.phone);
  assert.ok(invalidInfo.errors.message);

  const validInfo = validatePropertyInquiryForm({
    mode: "info",
    name: "Alex Morgan",
    email: "alex@example.com",
    phone: "(949) 555-0199",
    preferredDate: "",
    preferredTime: "",
    message: "Could you share more details about the outdoor loggia?",
  });
  assert.equal(validInfo.valid, true);
});

test("General contact form validates required fields and optional phone", () => {
  const invalid = validateGeneralContactForm({
    name: "",
    email: "invalid",
    phone: "12",
    inquiryTopic: "",
    message: "Hi",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.inquiryTopic);
  assert.ok(invalid.errors.message);

  const valid = validateGeneralContactForm({
    name: "Morgan Ellis",
    email: "morgan@example.com",
    phone: "",
    inquiryTopic: "Buying a Home in Southern California",
    message: "Interested in learning more about coastal communities in Orange County.",
  });
  assert.equal(valid.valid, true);
});
