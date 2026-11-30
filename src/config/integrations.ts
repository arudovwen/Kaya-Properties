/**
 * Zero-cost static integration configuration for Kaya Properties & Investment.
 *
 * Designed for ₦0/month static hosting (Vercel, Netlify, Cloudflare Pages)
 * connected to free-tier external tools:
 *  - WhatsApp native `wa.me` deep-links
 *  - Calendly / Cal.com booking widget
 *  - Selar / Paystack Storefront pay-per-sale book checkout
 *  - Tally.so / Google Forms embed + Google Sheets webhook lead storage
 *
 * Set any `VITE_*` value in `.env` or your hosting dashboard (Vercel/Netlify)
 * to activate live external connections with zero backend server cost.
 */

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

function cleanEnv(key: string): string {
  return (env[key] || '').trim();
}

export const INTEGRATIONS = {
  whatsappNumber: cleanEnv('VITE_WHATSAPP_NUMBER') || '2348005292776',
  whatsappDeskNumber: cleanEnv('VITE_WHATSAPP_DESK_NUMBER') || '2348091115292',
  calendlyUrl: cleanEnv('VITE_CALENDLY_URL'),
  selarBookUrl: cleanEnv('VITE_SELAR_BOOK_URL'),
  paystackBookUrl: cleanEnv('VITE_PAYSTACK_BOOK_URL'),
  tallyFormUrl: cleanEnv('VITE_TALLY_FORM_URL'),
  leadsWebhookUrl: cleanEnv('VITE_LEADS_WEBHOOK_URL'),
  estatesSheetCsvUrl: cleanEnv('VITE_ESTATES_SHEET_CSV_URL'),
};

export type LeadSource =
  | 'onboarding'
  | 'consultation'
  | 'contact-inquiry'
  | 'site-inspection'
  | 'brochure-request'
  | 'cheat-sheet'
  | 'book-order'
  | 'testimonial';

export interface LeadSubmissionResult {
  deliveredToWebhook: boolean;
}

/**
 * Dispatches form submissions to a free Google Sheets Apps Script webhook,
 * Tally/Formspree endpoint, or Make/Zapier webhook if `VITE_LEADS_WEBHOOK_URL`
 * is configured. Never throws on network/CORS hiccups so the visitor always
 * gets a fast, reliable confirmation experience.
 */
export async function submitLead(
  source: LeadSource,
  payload: Record<string, unknown>
): Promise<LeadSubmissionResult> {
  const record = {
    source,
    submittedAt: new Date().toISOString(),
    ...payload,
  };

  try {
    const existingRaw = window.localStorage.getItem('kaya_leads_log');
    const existing = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
    window.localStorage.setItem(
      'kaya_leads_log',
      JSON.stringify([record, ...existing].slice(0, 50))
    );
  } catch {
    // Ignore storage errors in restricted iframes or private mode
  }

  const webhookUrl = INTEGRATIONS.leadsWebhookUrl;
  if (!webhookUrl) {
    return { deliveredToWebhook: false };
  }

  try {
    const isGoogleAppsScript = webhookUrl.includes('script.google.com');
    await fetch(webhookUrl, {
      method: 'POST',
      mode: isGoogleAppsScript ? 'no-cors' : 'cors',
      headers: {
        'Content-Type': isGoogleAppsScript ? 'text/plain;charset=utf-8' : 'application/json',
      },
      body: JSON.stringify(record),
    });
    return { deliveredToWebhook: true };
  } catch {
    return { deliveredToWebhook: false };
  }
}
