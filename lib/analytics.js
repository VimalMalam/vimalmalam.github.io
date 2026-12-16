import { track } from "@vercel/analytics";

const ALLOWED_EVENTS = new Set([
  "resume_download",
  "project_link_click",
  "email_copy",
  "contact_success",
  "theme_change",
]);

/**
 * Privacy-safe analytics event wrapper.
 * Does nothing unless NEXT_PUBLIC_ANALYTICS_CUSTOM_EVENTS === "true".
 * Never pass PII (names, emails, or message text).
 */
export function trackEvent(name, properties = {}) {
  if (process.env.NEXT_PUBLIC_ANALYTICS_CUSTOM_EVENTS !== "true") {
    return;
  }

  if (!ALLOWED_EVENTS.has(name)) {
    return;
  }

  try {
    const safeProps = {};
    for (const [key, value] of Object.entries(properties)) {
      if (
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean"
      ) {
        safeProps[key] = value;
      }
    }
    track(name, safeProps);
  } catch {
    // Ignore analytics errors if blocked by client extensions.
  }
}
