export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;9024485649:AAF946dAgXhj1jW2WsU63RfUwcVES9sY6XA
  const chatId = process.env.TELEGRAM_CHAT_ID || "8775660112";
  if (!token) return res.status(500).json({ ok: false, error: "TELEGRAM_BOT_TOKEN belum diatur di Vercel." });

  const { nama, fitur, deskripsi, createdAt, file } = req.body || {};
  if (![nama, fitur, deskripsi].every(v => typeof v === "string" && v.trim())) {
    return res.status(400).json({ ok: false, error: "Data pengajuan tidak lengkap." });
  }

  const safe = (value, max) => String(value || "").trim().slice(0, max);
  const message = [
    "PENGAJUAN FITUR — NAILONG DIGITAL",
    "Versi: V2.00.0",
    "",
    `Nama: ${safe(nama, 150)}`,
    `Fitur: ${safe(fitur, 250)}`,
    `Deskripsi: ${safe(deskripsi, 3000)}`,
    `Waktu: ${safe(createdAt || new Date().toISOString(), 80)}`
  ].join("\n");

  const api = `https://api.telegram.org/bot${token}`;
  try {
    const msgResponse = await fetch(`${api}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message, disable_web_page_preview: true })
    });
    const msgResult = await msgResponse.json().catch(() => ({}));
    if (!msgResponse.ok || !msgResult.ok) {
      console.error("Telegram sendMessage error:", msgResult);
      return res.status(502).json({ ok: false, error: msgResult.description || "Telegram gagal mengirim pesan." });
    }

    let documentSent = false;
    if (file && typeof file.url === "string" && /^https:\/\/.+/i.test(file.url)) {
      const caption = `Lampiran pengajuan fitur\nNama file: ${safe(file.name, 700)}\nUkuran: ${(Number(file.size || 0) / 1024 / 1024).toFixed(2)} MB`;
      const docResponse = await fetch(`${api}/sendDocument`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, document: file.url, caption })
      });
      const docResult = await docResponse.json().catch(() => ({}));
      if (!docResponse.ok || !docResult.ok) {
        console.error("Telegram sendDocument error:", docResult);
        // Pesan teks sudah terkirim; tautan file tetap tersedia dalam pesan lanjutan.
        const linkResponse = await fetch(`${api}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text: `Lampiran: ${safe(file.name, 200)}\nURL file: ${file.url}`, disable_web_page_preview: true })
        });
        const linkResult = await linkResponse.json().catch(() => ({}));
        if (!linkResponse.ok || !linkResult.ok) {
          return res.status(502).json({ ok: false, messageSent: true, error: docResult.description || linkResult.description || "Pesan terkirim tetapi lampiran gagal dikirim." });
        }
      } else {
        documentSent = true;
      }
    }

    return res.status(200).json({ ok: true, messageSent: true, documentSent });
  } catch (error) {
    console.error("Telegram server error:", error);
    return res.status(502).json({ ok: false, error: "Tidak dapat terhubung ke Telegram. Cek Runtime Logs Vercel." });
  }
}
