import { test } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry, CONSENT_VERSION } from "../app/lib/consent.ts";

const valid = { fullName: "Example Person", email: "test@example.com", treatment: "Dental", adultConfirmed: true, consentDataProcessing: true, consentDisclaimer: true, consentVersion: CONSENT_VERSION };
test("accepts only minimum fields and exact consent", () => {
  assert.deepEqual(validateEnquiry(valid), { fullName: "Example Person", email: "test@example.com", treatment: "Dental" });
});
test("rejects missing, false, string and obsolete consent", () => {
  for (const value of [undefined, false, "true", null]) assert.equal(validateEnquiry({ ...valid, consentDataProcessing: value }), null);
  assert.equal(validateEnquiry({ ...valid, consentVersion: "old" }), null);
  assert.equal(validateEnquiry({ ...valid, adultConfirmed: false }), null);
});
test("rejects legacy medical fields, arbitrary treatment and Antalya", () => {
  for (const key of ["note", "photo", "medicalHistory", "report", "whatsapp", "treatmentCity"]) assert.equal(validateEnquiry({ ...valid, [key]: "example" }), null);
  assert.equal(validateEnquiry({ ...valid, treatment: "Antalya" }), null);
  assert.equal(validateEnquiry({ ...valid, treatment: "Other personal details" }), null);
});
test("rejects malformed and oversized identity fields", () => {
  assert.equal(validateEnquiry(null), null);
  assert.equal(validateEnquiry({ ...valid, email: "invalid" }), null);
  assert.equal(validateEnquiry({ ...valid, fullName: "x".repeat(121) }), null);
});
