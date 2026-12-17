// The Home Screen version: Flowcharter added to a phone with "Add to Home Screen", which opens without a browser
// around it. It has no printing, so Print does nothing there; it offers the phone's share sheet instead, which can
// print, save or send the chart's picture (John, December 17th 2026, after Lightreader's month table).

/** True in the Home Screen version (the manifest's `display: standalone`, or Safari's own flag for it). */
export const isHomeScreenApp = (): boolean =>
  (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches) ||
  (typeof navigator !== 'undefined' && (navigator as Navigator & { standalone?: boolean }).standalone === true);

/** What goes with a shared picture (house style §17): a sentence, a link sent separately, and a title. */
export type ShareWords = { title: string; text: string; url: string };
