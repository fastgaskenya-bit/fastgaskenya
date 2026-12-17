export function trackMetaEvent(eventName, payload = {}) {
  if (typeof window === "undefined") {
    return;
  }

  if (typeof window.fbq === "function" && window.__fastGasMetaPixelId) {
    window.fbq("trackSingle", window.__fastGasMetaPixelId, eventName, payload);
  }
}
