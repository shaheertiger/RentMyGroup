// Tiny module (kept out of the pSEO chunk) so the main bundle can recognise
// pSEO routes and, on a direct visit, load the page chunk before first render.
// That avoids replacing the prerendered HTML with a loading spinner.
import type { ComponentType } from 'react';

// Kept in sync with MONEY_PATHS in pseo/types.ts (inlined so this module stays tiny).
const MONEY = new Set(['/', '/monetize-facebook-group', '/monetize-whatsapp-group', '/facebook-group-advertising', '/whatsapp-group-advertising', '/group-advertising-marketplace', '/advertise-in-online-communities', '/how-to-make-money-from-facebook-groups-2026']);

export const isPseoPath = (p: string) =>
  MONEY.has(p) || p === '/templates' || p.startsWith('/templates/') || p === '/guides' || p.startsWith('/guides/') ||
  p === '/how-to' || p.startsWith('/how-to/');

export const loadPseoPage = () => import('../components/pseo/PseoPage.tsx');

let preloaded: ComponentType<any> | null = null;
export const setPreloadedPseoPage = (c: ComponentType<any>) => { preloaded = c; };
export const getPreloadedPseoPage = () => preloaded;
