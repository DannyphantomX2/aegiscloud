export const CONSENT_KEY = "aegis-consent";

type Gtag = (...args: unknown[]) => void;

// Sends nothing unless the visitor has accepted analytics
export function track(event: string, params: Record<string, string>) {
  try {
    if (localStorage.getItem(CONSENT_KEY) !== "granted") return;
  } catch {
    return;
  }
  (window as unknown as { gtag?: Gtag }).gtag?.("event", event, params);
}
