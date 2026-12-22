/**
 * Cloudflare Worker — serves static assets + handles /api/contact
 */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContact(request, env);
    }

    // Serve static assets (Astro dist/)
    return env.ASSETS.fetch(request);
  },
};

async function handleContact(request, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS });
  }

  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }

  const { name, email, message } = body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return json({ error: 'name, email and message are required' }, 422);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Invalid email address' }, 422);
  }

  if (message.trim().length < 10) {
    return json({ error: 'Message must be at least 10 characters' }, 422);
  }

  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return json({ error: 'Email service not configured' }, 500);
  }

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px">
      <h2 style="color:#4ADE80;margin-bottom:4px">New Portfolio Contact</h2>
      <p style="color:#6B7280;font-size:14px;margin-top:0">From your personal portfolio website</p>
      <hr style="border:1px solid #E5E7EB;margin:20px 0"/>
      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td style="padding:8px 0;color:#6B7280;font-size:14px;width:80px"><strong>Name</strong></td>
          <td style="padding:8px 0;font-size:15px">${esc(name)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B7280;font-size:14px"><strong>Email</strong></td>
          <td style="padding:8px 0;font-size:15px"><a href="mailto:${esc(email)}" style="color:#4ADE80">${esc(email)}</a></td>
        </tr>
      </table>
      <hr style="border:1px solid #E5E7EB;margin:20px 0"/>
      <p style="color:#374151;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(message)}</p>
      <hr style="border:1px solid #E5E7EB;margin:20px 0"/>
      <p style="color:#9CA3AF;font-size:12px">Reply to <a href="mailto:${esc(email)}" style="color:#4ADE80">${esc(email)}</a></p>
    </div>
  `;

  let resendRes;
  try {
    resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['saurabh.gupta18891@gmail.com'],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        html,
      }),
    });
  } catch {
    return json({ error: 'Failed to reach email service' }, 502);
  }

  if (!resendRes.ok) {
    return json({ error: 'Email delivery failed' }, 502);
  }

  return json({ success: true });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
