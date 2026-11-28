# NAILONG DIGITAL — Ajukan Fitur (Glass + Firebase + Telegram)

## Penting: struktur deployment
Ekstrak ZIP ini. Upload **ISI folder hasil ekstrak** sebagai root project Vercel, bukan folder induk yang membungkusnya. Pada root harus terlihat `index.html`, `package.json`, `vercel.json`, dan folder `api/telegram.js`. Endpoint Telegram ada di `api/telegram.js`.

## Vercel Environment Variables
Di project Vercel yang memasang domain `ajuanfiturnailong.vercel.app`, pastikan Environment **Production** memiliki:
- `TELEGRAM_BOT_TOKEN` = token bot baru dari BotFather (token lama yang pernah terekspos wajib di-revoke).
- `TELEGRAM_CHAT_ID` = `8775660112` (chat ID tujuan yang sudah kamu konfirmasi).

Jangan masukkan token ke HTML/ZIP. Setelah deploy, tes endpoint dengan membuka `/api/telegram`. Hasil yang benar berupa JSON berisi `endpoint`, `tokenConfigured`, dan `chatIdConfigured`. GET hanya untuk tes; pengiriman sebenarnya memakai POST dari formulir.

## Telegram
Buka chat bot dan kirim `/start` sebelum tes.

## Firebase
- Authentication → Sign-in method → aktifkan Anonymous.
- Realtime Database → Rules: salin `database.rules.json` lalu Publish.
- Storage → Rules: salin `storage.rules.txt` lalu Publish.
- Pastikan `databaseURL` pada `index.html` sama persis dengan URL Realtime Database pada Firebase Console. Nilai yang ada di file ini dipertahankan dari ZIP sebelumnya; verifikasi di console sebelum menggantinya.

## Deploy
Deploy ulang ke project Vercel yang sama dan pastikan root project berisi file-file di atas. Setelah deployment Ready, buka `https://ajuanfiturnailong.vercel.app/api/telegram`. Jika masih 404, berarti file/folder `api` belum berada di root project yang dideploy.

Tidak ada integrasi WhatsApp di project ini.
