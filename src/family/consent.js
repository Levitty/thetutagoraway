// A parent's consent to keep a child's learning record (Kenya Data Protection Act, s.33: a child's data is
// processed only with the consent of a parent or guardian). Every new child row carries who agreed, when and to
// which wording; the database refuses a child without them (20261203u). Change CHILD_CONSENT_VERSION whenever
// CHILD_CONSENT_TEXT changes, so each child's row says which wording the parent agreed to.
export const CHILD_CONSENT_VERSION = '2026-12';

export const CHILD_CONSENT_TEXT =
  "I am this child's parent or guardian, and I agree to Tutagora keeping their practice, answers and progress so HOREB can teach them. I can delete them at any time.";

// The consent fields for a children insert. consent_at is set again by the database to its own clock.
export const childConsentFields = (parentId) => ({
  consent_by: parentId,
  consent_at: new Date().toISOString(),
  consent_text_version: CHILD_CONSENT_VERSION,
});
