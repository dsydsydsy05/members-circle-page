const NFC_RETURN_PATH = /^\/nfc\/[A-Za-z0-9_-]{16,128}$/;

/** Where a sign-in or sign-up is allowed to send someone afterwards. */
const HACKER_HOUSE_RETURN_PATH = "/hacker-house";

export function safeNfcReturnPath(value: unknown, fallback = "/onboarding") {
  return typeof value === "string" && NFC_RETURN_PATH.test(value) ? value : fallback;
}

/**
 * Residency applicants return to Hacker House, NFC visitors to their pass; normal entry stays membership.
 */
export function safeAuthReturnPath(value: unknown, fallback = "/onboarding") {
  return typeof value === "string" && (NFC_RETURN_PATH.test(value) || value === HACKER_HOUSE_RETURN_PATH) ? value : fallback;
}

export function safeAuthMode(value: unknown): "signin" | "signup" {
  return value === "signup" ? "signup" : "signin";
}
