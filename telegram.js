export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || '8775660112';
  if (!token) return res.status(500).json({ error: 'Telegram bot token is not configured' });

  const { nama, fitur, deskripsi, createdAt, file } = req.body || {};
  if (![nama, fitur, deskripsi].every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ error: 'Invalid submission' });
  }
  const text = [
    '💡 PENGAJUAN FITUR — NAILONG DIGITAL',
    '',
    `👤 Nama: ${nama.trim().slice(0, 200)}`,
    `✨ Fitur: ${fitur.trim().slice(0, 300)}`,
    `📝 Deskripsi: ${deskripsi.trim().slice(0, 3500)}`,
    `🕒 Waktu: ${String(createdAt || new Date().toISOString()).slice(0, 80)}`
  ].join('\n');

  const api = `https://api.telegram.org/bot${token}`;
  try {
    const message = await fetch(`${api}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    const messageResult = await message.json();
    if (!message.ok || !messageResult.ok) return res.status(502).json({ error: 'Telegram message failed' });

    if (file && typeof file.url === 'string' && /^https:\/\//i.test(file.url)) {
      const caption = `📎 Lampiran: ${String(file.name || 'file').slice(0, 900)}\nUkuran: ${Math.round(Number(file.size || 0) / 1024)} KB`;
      const document = await fetch(`${api}/sendDocument`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, document: file.url, caption })
      });
      const documentResult = await document.json();
      if (!document.ok || !documentResult.ok) return res.status(502).json({ error: 'Telegram attachment failed' });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Telegram API error:', error);
    return res.status(502).json({ error: 'Telegram request failed' });
  }
}
