// Google Analytics 4: one measurement ID shared by all ahsanafzal.com sites.
const ENV_ID = process.env.NEXT_PUBLIC_GA_ID;
// G-Q8QRTDQF9J is the deleted stream; ignore it if a hosting setting still holds it.
export const GA_ID = ENV_ID && ENV_ID !== 'G-Q8QRTDQF9J' ? ENV_ID : 'G-87M6YYMD83';
export const GA_HOST = 'www.ahsanafzal.com';
/** Short site name sent with every event, so one GA4 property can split the five sites. */
export const GA_SITE = 'portfolio';

type GaWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  gaPending?: unknown[][];
};

type EventParams = Record<string, string | number | boolean>;

/** Every event carries { site, page_path, label }. Path only (no query string), never personal data. */
export function withBaseParams(params: EventParams, path: string): EventParams {
  const label = params.label ?? params.method ?? params.target ?? params.tool ?? 'none';
  return { site: GA_SITE, page_path: path, label: String(label), ...params };
}

/** Sends one event. Does nothing off the live site, and never throws if GA is blocked. */
export function track(name: string, params: EventParams = {}) {
  if (typeof window === 'undefined' || window.location.hostname !== GA_HOST) return;
  const w = window as GaWindow;
  try {
    const full = withBaseParams(params, window.location.pathname);
    if (w.gtag) w.gtag('event', name, full);
    else (w.gaPending = w.gaPending || []).push([name, full]);
  } catch {
    /* analytics must never break the page */
  }
}
