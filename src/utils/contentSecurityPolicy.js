// The Content-Security-Policy header (1.7.19). The edge worker sets it on
// every page it serves, and vite.config.js's preview server does the same,
// so the e2e suite runs under the policy production sends.
//
// The app views (the builder and the share page, APP_VIEWS) get the strict
// one: scripts, workers, styles, fonts and connections only from this site,
// images only from this site or inline (a CV's photos are data: URLs, and
// cvForm.js refuses anything else on import), no plugins, no framing. Those
// are the pages where a CV is typed, saved and shown, and none of them
// loads a third-party script. 'unsafe-inline' for styles stays: html2canvas
// writes <style> into the clone it paints the PDF from.
//
// Content pages carry AdSense, whose scripts come from hosts Google changes
// without notice, so they get only what can't break it: no plugins, no
// <base> hijack, no form posting elsewhere, no framing.
//
// Plain module, no window: the worker and vite.config.js import it.

const APP_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "frame-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const CONTENT_POLICY = [
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

export function contentSecurityPolicy(isAppView) {
  return isAppView ? APP_POLICY : CONTENT_POLICY
}
