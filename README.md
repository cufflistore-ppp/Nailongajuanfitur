# NAILONG DIGITAL — Ajuan Fitur

Website pengajuan fitur dengan Firebase Realtime Database dan pengiriman pesan/lampiran ke Telegram langsung dari `index.html`.

## Konfigurasi Telegram
Buka `index.html`, cari `CONFIG TELEGRAM`, lalu isi `TELEGRAM_TOKEN` dan `TELEGRAM_CHAT_ID`.

**Peringatan:** token yang diletakkan di HTML dapat dilihat oleh siapa pun yang membuka website. Gunakan bot khusus untuk proyek ini, jangan bot utama. Jika token pernah terpublikasikan, revoke lewat @BotFather dan buat token baru.

Lampiran diunggah ke Firebase Storage lalu dikirim ke Telegram sebagai dokumen melalui URL unduhan.
