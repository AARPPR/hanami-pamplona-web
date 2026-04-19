export const prerender = false;

import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  const headers = { 'Content-Type': 'application/json' };

  let email: string;
  try {
    const body = await request.json();
    email = String(body?.email ?? '').trim().toLowerCase();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'bad_request' }), { status: 400, headers });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ ok: false, error: 'invalid_email' }), { status: 400, headers });
  }

  const apiKey = import.meta.env.BREVO_API_KEY;
  const listId = Number(import.meta.env.BREVO_LIST_ID);

  if (apiKey && listId) {
    const res = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': apiKey },
      body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => '');
      console.error('[subscribe] Brevo error', res.status, msg);
      return new Response(JSON.stringify({ ok: false, error: 'upstream_error' }), { status: 502, headers });
    }
  } else {
    // Stub: BREVO_API_KEY / BREVO_LIST_ID not set — log and return 200
    console.log('[subscribe] stub mode — email received:', email);
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
};
