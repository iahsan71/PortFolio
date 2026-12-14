// Google Analytics 4: one measurement ID shared by all ahsanafzal.com sites.
const ENV_ID = process.env.NEXT_PUBLIC_GA_ID;
// G-Q8QRTDQF9J is the deleted stream; ignore it if a hosting setting still holds it.
export const GA_ID = ENV_ID && ENV_ID !== 'G-Q8QRTDQF9J' ? ENV_ID : 'G-87M6YYMD83';
export const GA_HOST = 'www.ahsanafzal.com';

type GaWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  gaPending?: unknown[][];
};

/** Sends one event. Does nothing off the live site, and never throws if GA is blocked. */
export function track(name: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === 'undefined' || window.location.hostname !== GA_HOST) return;
  const w = window as GaWindow;
  try {
    if (w.gtag) w.gtag('event', name, params);
    else (w.gaPending = w.gaPending || []).push([name, params]);
  } catch {
    /* analytics must never break the page */
  }
}
