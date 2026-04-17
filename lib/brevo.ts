function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function buildEmailTemplate({ name, accessLink }: { name: string; accessLink: string }) {
  const safeName = escapeHtml(name)
  const safeLink = encodeURI(accessLink)

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Akses KontenStudioAI</title>
</head>
<body style="margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;background:#fafaf9;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#fafaf9;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">
          <!-- HEADER -->
          <tr>
            <td style="background:linear-gradient(135deg,#7e22ce,#9333ea);padding:32px 40px;text-align:center;">
              <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:800;letter-spacing:-0.3px;">Konten<span style="opacity:0.85;">StudioAI</span></h1>
              <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;font-size:13px;">Tools AI untuk Konten Produk</p>
            </td>
          </tr>
          <!-- BODY -->
          <tr>
            <td style="padding:36px 40px 40px;">
              <h2 style="color:#18181b;margin:0 0 8px;font-size:20px;">Halo ${safeName}! &#127881;</h2>
              <p style="color:#52525b;font-size:15px;line-height:1.6;margin:0 0 28px;">
                Terima kasih sudah bergabung dengan <strong style="color:#18181b;">KontenStudioAI</strong>. Akses produk kamu sudah siap!
              </p>

              <!-- CTA Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#faf5ff;border:2px solid #e9d5ff;border-radius:12px;margin:0 0 28px;">
                <tr>
                  <td style="padding:28px;text-align:center;">
                    <p style="color:#581c87;font-size:12px;margin:0 0 16px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;">🔑 Link Akses Produk Kamu</p>
                    <a href="${safeLink}" style="display:inline-block;background:#9333ea;color:#ffffff;padding:14px 36px;border-radius:10px;text-decoration:none;font-weight:700;font-size:15px;">
                      Buka Halaman Akses →
                    </a>
                    <p style="color:#a1a1aa;font-size:11px;margin:12px 0 0;">Link ini bersifat personal untuk kamu. Jangan bagikan ke orang lain.</p>
                  </td>
                </tr>
              </table>

              <!-- Steps -->
              <h3 style="color:#18181b;margin:0 0 12px;font-size:15px;font-weight:700;">Langkah Selanjutnya:</h3>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:10px 14px;background:#fafaf9;border-radius:8px;margin-bottom:6px;">
                    <p style="color:#18181b;font-size:14px;line-height:1.6;margin:0;"><strong style="color:#9333ea;">1.</strong> Klik link di atas untuk buka halaman akses</p>
                  </td>
                </tr>
                <tr><td style="height:6px;"></td></tr>
                <tr>
                  <td style="padding:10px 14px;background:#fafaf9;border-radius:8px;">
                    <p style="color:#18181b;font-size:14px;line-height:1.6;margin:0;"><strong style="color:#9333ea;">2.</strong> Ikuti panduan yang tersedia di halaman akses</p>
                  </td>
                </tr>
                <tr><td style="height:6px;"></td></tr>
                <tr>
                  <td style="padding:10px 14px;background:#fafaf9;border-radius:8px;">
                    <p style="color:#18181b;font-size:14px;line-height:1.6;margin:0;"><strong style="color:#9333ea;">3.</strong> Gabung grup Telegram untuk support & tips</p>
                  </td>
                </tr>
              </table>

              <!-- Separator -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0;">
                <tr><td style="border-top:1px solid #e4e4e7;"></td></tr>
              </table>

              <p style="color:#71717a;font-size:13px;line-height:1.6;margin:0 0 6px;">
                <strong style="color:#52525b;">⭐ Simpan email ini!</strong> Link di atas adalah akses permanenmu.
              </p>
              <p style="color:#71717a;font-size:13px;line-height:1.6;margin:0;">
                Butuh bantuan? Hubungi kami via <strong>Telegram</strong> atau balas email ini.
              </p>
            </td>
          </tr>
          <!-- FOOTER -->
          <tr>
            <td style="background:#fafaf9;padding:20px 40px;text-align:center;border-top:1px solid #f4f4f5;">
              <p style="color:#a1a1aa;font-size:11px;margin:0;">
                &copy; ${new Date().getFullYear()} KontenStudioAI. Semua hak dilindungi.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()
}

import { getAllConfig } from '@/lib/config'

export async function sendAccessEmail({
  to,
  name,
  accessLink,
}: {
  to: string
  name: string
  accessLink: string
}) {
  const cfg = await getAllConfig()
  const fromName = cfg.brevo_from_name || process.env.BREVO_FROM_NAME || 'KontenStudio AI'
  const fromEmail = cfg.brevo_from_email || process.env.BREVO_FROM_EMAIL || 'noreply@kontenstudioai.site'
  const subject = cfg.email_subject || 'Selamat! Akses KontenStudioAI kamu sudah siap 🎉'

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: fromName, email: fromEmail },
      to: [{ email: to, name }],
      subject,
      htmlContent: buildEmailTemplate({ name, accessLink }),
    }),
  })

  if (!response.ok) {
    const errorBody = await response.text()
    throw new Error(`Brevo error: ${response.status} — ${errorBody}`)
  }
}
