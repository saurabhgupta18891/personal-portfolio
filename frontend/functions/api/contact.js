/**
 * Cloudflare Pages Function — POST /api/contact
 * Receives contact form submissions and sends email via Resend API.
 * Required env var: RESEND_API_KEY (set in Cloudflare Pages → Settings → Environment variables)
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  // ── Parse body ──────────────────────────────────────────────
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const { name, email, message } = body;

  // ── Validate ─────────────────────────────────────────────────
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return jsonResponse({ error: 'name, email and message are required' }, 422);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return jsonResponse({ error: 'Invalid email address' }, 422);
  }

  if (message.trim().length < 10) {
    return jsonResponse({ error: 'Message must be at least 10 characters' }, 422);
  }

  // ── Send via Resend ───────────────────────────────────────────
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY env var not set');
    return jsonResponse({ error: 'Email service not configured' }, 500);
  }

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px">
      <h2 style="color:#4ADE80;margin-bottom:4px">New Portfolio Contact</h2>
      <p style="color:#6B7280;font-size:14px;margin-top:0">From your personal portfolio website</p>
      <hr style="border:1px solid #E5E7EB;margin:20px 0"/>
      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td style="padding:8px 0;color:#6B7280;font-size:14px;width:80px"><strong>Name</strong></td>
          <td style="padding:8px 0;font-size:15px">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B7280;font-size:14px"><strong>Email</strong></td>
          <td style="padding:8px 0;font-size:15px">
            <a href="mailto:${escapeHtml(email)}" style="color:#4ADE80">${escapeHtml(email)}</a>
          </td>
        </tr>
      </table>
      <hr style="border:1px solid #E5E7EB;margin:20px 0"/>
      <p style="color:#374151;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</p>
      <hr style="border:1px solid #E5E7EB;margin:20px 0"/>
      <p style="color:#9CA3AF;font-size:12px">
        Reply directly to <a href="mailto:${escapeHtml(email)}" style="color:#4ADE80">${escapeHtml(email)}</a> to respond.
      </p>
    </div>
  `;

  let resendRes;
  try {
    resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['saurabh.gupta18891@gmail.com'],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        html,
      }),
    });
  } catch (err) {
    console.error('Resend fetch failed:', err);
    return jsonResponse({ error: 'Failed to reach email service' }, 502);
  }

  if (!resendRes.ok) {
    const errBody = await resendRes.text();
    console.error('Resend error:', resendRes.status, errBody);
    return jsonResponse({ error: 'Email delivery failed' }, 502);
  }

  return jsonResponse({ success: true, message: 'Message sent successfully' }, 200);
}

// ── Helpers ───────────────────────────────────────────────────
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
