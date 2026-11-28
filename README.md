# NAILONG DIGITAL — Ajukan Fitur (Glass + Telegram)

Website ini menyimpan pengajuan ke Firebase Realtime Database, mengunggah lampiran ke Firebase Storage, lalu mengirim notifikasi ke Telegram. Tidak ada integrasi WhatsApp.

## 1. Vercel Environment Variables

Tambahkan di Vercel → Project → Settings → Environment Variables:

- `TELEGRAM_BOT_TOKEN` = token bot Telegram BARU dari @BotFather (setelah token lama di-revoke).
- `TELEGRAM_CHAT_ID` = chat ID tujuan Telegram. Opsional; jika tidak diisi, kode memakai nilai bawaan lama `8775660112`.

Pilih environment Production (tambahkan Preview/Development juga jika dipakai), lalu Redeploy.

Penting: penerima harus membuka chat bot dan mengirim `/start`. Bot tidak bisa memulai percakapan pribadi sendiri.

## 2. Firebase Authentication

Firebase Console → Authentication → Sign-in method → aktifkan **Anonymous**.

## 3. Firebase Realtime Database

- Database URL yang dipasang di `index.html` saat ini: `https://ajukan-fitur-default-rtdb.firebaseio.com`.
- Jika URL di halaman Firebase Console → Realtime Database → Data berbeda (misalnya domain `firebasedatabase.app` atau region tertentu), ganti nilai `databaseURL` di `index.html` dengan URL persis dari konsol.
- Salin isi `database.rules.json` ke Realtime Database → Rules → Publish.

Rules hanya mengizinkan user yang sudah terautentikasi (termasuk Anonymous Auth) membuat pengajuan baru. Pembacaan publik, edit, dan penghapusan ditutup.

## 4. Firebase Storage

Salin isi `storage.rules.txt` ke Firebase Console → Storage → Rules → Publish.
Rules mengizinkan upload untuk user terautentikasi maksimal 40 MB di folder `attachments/`.

Pastikan Firebase Storage sudah dibuat/diaktifkan untuk project `ajukan-fitur`.

## 5. Deploy

Upload isi folder `Nailongajuanfitur-main` ke GitHub lalu hubungkan/deploy ke Vercel. Setelah Environment Variables ditambahkan, lakukan Redeploy.

## Catatan keamanan

Jangan masukkan token bot ke HTML atau GitHub. Token bot yang pernah dikirim di chat/screenshot harus di-revoke lewat @BotFather dan diganti token baru. Jangan gunakan token lama.
