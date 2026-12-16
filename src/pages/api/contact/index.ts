import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

const TO_EMAIL   = ['vinnysplumbing@gmail.com', 'miles.j.keaveny@gmail.com'];
const FROM_EMAIL = "Vinny's Pipe Repair <noreply@vinnyspiperepairdraincleaning.com>";

export const GET: APIRoute = async () => {
  return new Response(JSON.stringify({ status: 'ok', key: !!import.meta.env.RESEND_API_KEY }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request }) => {
  const proto = request.headers.get('x-forwarded-proto') || 'http';
  const host  = request.headers.get('x-forwarded-host') || request.headers.get('host') || 'vinnyspiperepairdraincleaning.com';
  const successUrl = `${proto}://${host}/contact-success/`;

  const data = await request.formData();

  // Honeypot spam guard
  const honeypot  = (data.get('fax')     as string | null) ?? '';
  const honeypot2 = (data.get('website') as string | null) ?? '';
  if (honeypot || honeypot2) return Response.redirect(successUrl, 303);

  const name    = (data.get('name')    as string | null)?.trim() ?? '';
  const phone   = (data.get('phone')   as string | null)?.trim() ?? '';
  const email   = (data.get('email')   as string | null)?.trim() ?? '';
  const address = (data.get('address') as string | null)?.trim() ?? '';
  const message = (data.get('message') as string | null)?.trim() ?? '';

  // Reject URLs in address field — real customers don't paste links
  if (/https?:\/\//i.test(address)) return Response.redirect(successUrl, 303);

  // Reject non-Latin submissions (Cyrillic, etc.) — not a real Bronx lead
  const hasNonLatin = /[^\u0000-\u024F\u1E00-\u1EFF]/u.test(name + message + address);
  if (hasNonLatin) return Response.redirect(successUrl, 303);

  if (!name || !message) {
    return new Response(JSON.stringify({ error: 'Missing required fields.' }), { status: 400 });
  }

  const resend = new Resend(import.meta.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from:    FROM_EMAIL,
    to:      TO_EMAIL,
    replyTo: email || undefined,
    subject: `New Form Submission from Vinny's Site - From "${name}"`,
    text: [
      `Name:      ${name}`,
      phone   ? `Phone:     ${phone}`   : '',
      email   ? `Email:     ${email}`   : '',
      address ? `Address:   ${address}` : '',
      '',
      message,
    ].filter(Boolean).join('\n'),
  });

  if (error) {
    console.error('Resend error:', error);
    return new Response(JSON.stringify({ error: 'Failed to send.' }), { status: 500 });
  }

  return Response.redirect(successUrl, 303);
};
