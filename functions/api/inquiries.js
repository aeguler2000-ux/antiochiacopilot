// Cloudflare Pages Functions sample endpoint (not active unless deployed with Pages Functions).
// Add Turnstile verification, email provider and storage according to your production setup.
export async function onRequestPost(context) {
  try {
    const data = await context.request.json();
    const required = ['name', 'email'];
    for (const key of required) {
      if (!data[key] || String(data[key]).trim().length < 2) {
        return new Response(JSON.stringify({ ok: false, error: `Missing ${key}` }), { status: 400 });
      }
    }
    // TODO: Verify Cloudflare Turnstile token server-side.
    // TODO: Send email via transactional provider.
    // TODO: Store only necessary data and define retention.
    return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request' }), { status: 400 });
  }
}
