export const config = {
  matcher: ['/', '/index.html'],
};

export default function middleware(request) {
  const url = new URL(request.url);
  const cookie = request.headers.get('cookie') || '';

  // Kung naka-set na ang admin cookie, ituloy sa totoong index.html
  if (cookie.includes('sb_admin_unlocked=1')) {
    return;
  }

  // Kung nag-submit ng secret unlock key (?unlock=SABLAYAN2026), mag-set ng cookie
  if (url.searchParams.get('unlock') === 'gaba23') {
    return new Response(null, {
      status: 302,
      headers: {
        'Location': '/',
        'Set-Cookie': 'sb_admin_unlocked=1; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400',
      },
    });
  }

  // Maintenance HTML lang ang ipapadala sa publiko (zero portal HTML sa View Source)
  return new Response(
    `<!DOCTYPE html>
    <html lang="tl">
    <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Website Under Maintenance - SB Sablayan</title></head>
    <body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#082240;color:#fff;font-family:sans-serif;text-align:center;padding:24px;">
      <div style="max-width:420px;background:#0d3562;border:2px solid #fbbf24;border-radius:16px;padding:32px;">
        <div style="color:#fcd34d;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">System Advisory</div>
        <h1 style="margin:0 0 12px;font-size:24px;">Website Under Maintenance</h1>
        <p style="color:#dbeafe;font-size:14px;line-height:1.5;">Ang opisyal na portal ng <strong>Sangguniang Bayan of Sablayan</strong> ay kasalukuyang sumasailalim sa system update at database maintenance.</p>
      </div>
    </body>
    </html>`,
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}
