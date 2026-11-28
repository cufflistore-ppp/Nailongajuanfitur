# Nailong Ajukan Fitur — Glass + Telegram

Website pengajuan fitur tanpa halaman founder atau panel admin. Setiap pengajuan dikirim dari website melalui endpoint server-side ke chat Telegram tujuan `8775660112`, termasuk teks dan lampiran yang diunggah.

## Deploy ke Vercel
1. Upload isi folder ini ke repository GitHub dan deploy ke Vercel.
2. Di Vercel → Project Settings → Environment Variables, isi `TELEGRAM_BOT_TOKEN` dengan token bot baru yang sudah dirotasi melalui BotFather.
3. `TELEGRAM_CHAT_ID` opsional; default-nya `8775660112`.
4. Redeploy setelah mengatur environment variables.
5. Pastikan penerima sudah membuka chat bot dan menekan `/start` agar bot dapat mengirim pesan.
6. Atur konfigurasi Firebase Realtime Database/Storage sesuai project kamu.

Token bot hanya disimpan di environment server, bukan di file HTML publik. Endpoint `api/telegram.js` mengirim teks dan URL lampiran ke chat tujuan.
