export default async function handler(req, res) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // Safe browser test: confirms that Vercel actually deployed this function.
  // Never return token/chat ID values.
  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      endpoint: 'NAILONG Telegram API',
      method: 'POST',
      tokenConfigured: Boolean(token),
      chatIdConfigured: Boolean(chatId)
    });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!token) return res.status(500).json({ error: 'TELEGRAM_BOT_TOKEN belum diisi di Vercel Production.' });
  if (!chatId) return res.status(500).json({ error: 'TELEGRAM_CHAT_ID belum diisi di Vercel Production.' });

  const { nama, fitur, deskripsi, createdAt, file } = req.body || {};
  if (![nama, fitur, deskripsi].every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ error: 'Data pengajuan tidak lengkap.' });
  }

  const messageText = [
    '💡 PENGAJUAN FITUR — NAILONG DIGITAL', '',
    `👤 Nama: ${nama.trim().slice(0, 200)}`,
    `✨ Fitur: ${fitur.trim().slice(0, 300)}`,
    `📝 Deskripsi: ${deskripsi.trim().slice(0, 3500)}`,
    `🕒 Waktu: ${String(createdAt || new Date().toISOString()).slice(0, 80)}`
  ].join('\n');
  const apiUrl = `https://api.telegram.org/bot${token}`;

  try {
    const messageResponse = await fetch(`${apiUrl}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: messageText })
    });
    const messageResult = await messageResponse.json().catch(() => ({}));
    if (!messageResponse.ok || !messageResult.ok) {
      console.error('Telegram sendMessage failed:', messageResult.description || messageResponse.status);
      return res.status(502).json({ error: `Telegram menolak pesan: ${messageResult.description || `HTTP ${messageResponse.status}`}` });
    }

    if (file && typeof file.url === 'string' && /^https:\/\//i.test(file.url)) {
      const caption = `📎 Lampiran: ${String(file.name || 'file').slice(0, 800)}\nUkuran: ${Math.round(Number(file.size || 0) / 1024)} KB`;
      const fileResponse = await fetch(`${apiUrl}/sendDocument`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, document: file.url, caption })
      });
      const fileResult = await fileResponse.json().catch(() => ({}));
      if (!fileResponse.ok || !fileResult.ok) {
        console.error('Telegram sendDocument failed:', fileResult.description || fileResponse.status);
        return res.status(502).json({ error: `Pesan terkirim, tetapi lampiran gagal: ${fileResult.description || `HTTP ${fileResponse.status}`}` });
      }
    }
    return res.status(200).json({ ok: true, message: 'Telegram notification sent' });
  } catch (error) {
    console.error('Telegram API request error:', error);
    return res.status(502).json({ error: 'Server gagal menghubungi Telegram. Periksa Runtime Logs Vercel.' });
  }
}
