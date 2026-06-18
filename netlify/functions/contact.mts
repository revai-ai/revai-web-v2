// Contact form backend — receives the submission from the front-end form and
// delivers it as an email via Resend. The Resend API key stays server-side only;
// it is never exposed to the client bundle (no VITE_* usage here).

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
  _honeypot?: string;
}

// The service <select> on this site uses the human-readable label itself as the
// <option value> (see src/components/contact.js → serviceOptions), so the posted
// `service` is already display-ready in whatever language the visitor picked.
// No slug→label mapping is needed; we pass the value through as-is.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export default async (req: Request) => {
  if (req.method !== 'POST') {
    return json(405, { success: false, error: 'Method not allowed' });
  }

  let data: ContactPayload;
  try {
    data = await req.json();
  } catch {
    return json(400, { success: false, error: 'Invalid request body' });
  }

  // Honeypot — if a bot filled the hidden field, pretend success and send nothing.
  if (data._honeypot && data._honeypot.trim() !== '') {
    return json(200, { success: true });
  }

  const name = (data.name || '').trim();
  const email = (data.email || '').trim();
  const service = (data.service || '').trim();
  const message = (data.message || '').trim();
  const phone = (data.phone || '').trim();
  const company = (data.company || '').trim();

  if (!name || !email || !service || !message) {
    return json(400, { success: false, error: 'Missing required fields' });
  }
  if (!EMAIL_RE.test(email)) {
    return json(400, { success: false, error: 'Invalid email address' });
  }

  // Server-side env vars only (already configured in the Netlify dashboard).
  // The fallbacks below are for local dev only; in production Netlify supplies them.
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'info@automatizace-ai.cz';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'kontakt@automatizace-ai.cz';

  if (!apiKey) {
    console.error('contact: RESEND_API_KEY is not configured');
    return json(500, { success: false, error: 'Email service not configured' });
  }

  const text = `Nová zpráva z kontaktního formuláře
========================================
Jméno: ${name}
Email: ${email}
Telefon: ${phone || 'Neuvedeno'}
Firma: ${company || 'Neuvedeno'}
Zájem o službu: ${service}

Zpráva:
${message}
`;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `Kontaktní formulář <${fromEmail}>`,
        to: [toEmail],
        reply_to: email,
        subject: `Nová poptávka z webu — ${name} (${service})`,
        text,
      }),
    });

    if (!resendResponse.ok) {
      console.error(`contact: Resend API responded ${resendResponse.status}`);
      return json(502, { success: false, error: 'Failed to send message' });
    }

    return json(200, { success: true });
  } catch (error) {
    console.error('contact: unexpected error sending email', error instanceof Error ? error.message : error);
    return json(500, { success: false, error: 'Failed to send message' });
  }
};
