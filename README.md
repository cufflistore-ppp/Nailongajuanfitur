NAILONG DIGITAL - AJUKAN FITUR (HTML direct Telegram)

1. Buka index.html dan isi TELEGRAM_TOKEN serta TELEGRAM_CHAT_ID pada konfigurasi bot Telegram.
2. Upload isi folder ke hosting statis (mis. Vercel).
3. Pastikan Firebase Realtime Database dan Storage rules mengizinkan alur aplikasi ini.
4. Tes pengajuan teks dan lampiran. Telegram harus sudah dimulai /start oleh chat tujuan.

PENTING: token di HTML dapat dilihat siapa pun. Gunakan bot khusus, jangan token bot penting. Lampiran diunggah ke Firebase Storage lalu dikirim sebagai URL melalui Telegram sendDocument. Pengiriman langsung browser bergantung pada koneksi/CORS browser dan Telegram API.
