# NAILONG DIGITAL — AJUKAN FITUR V2.00.0

## Fitur
- Pengajuan disimpan ke Firebase Realtime Database.
- Lampiran (maksimal 40 MB) diunggah ke Firebase Storage.
- Setelah upload berhasil, URL file ditampilkan di halaman dan bisa dibuka/disalin.
- Notifikasi Telegram dikirim dari Vercel Function (token tidak diletakkan di HTML).
- Jika Telegram gagal, halaman menampilkan alasan error; tidak menampilkan sukses palsu.
- Ikon antarmuka menggunakan Font Awesome (`fa-solid fa-...`), bukan emoji.

## Wajib sebelum deploy
1. Di `index.html`, isi `databaseURL` dengan URL persis dari Firebase Console > Realtime Database > Data. ZIP sumber belum memiliki URL ini; jangan menebak URL.
2. Firebase Console > Authentication > Sign-in method: aktifkan Anonymous.
3. Buat/aktifkan Realtime Database dan Storage.
4. Terapkan `database.rules.json` ke Realtime Database Rules.
5. Terapkan `storage.rules.txt` ke Firebase Storage Rules.
6. Di Vercel > Project Settings > Environment Variables, buat:
   - `TELEGRAM_BOT_TOKEN` = token BOT BARU dari BotFather
   - `TELEGRAM_CHAT_ID` = `8775660112`
7. Pastikan pengguna sudah membuka bot dan mengirim `/start`.
8. Upload ISI folder `Nailongajuanfitur-main` ke root project Vercel, lalu deploy Production.

## Tes endpoint
Buka `https://DOMAIN-KAMU/api/telegram` dengan browser GET. Hasil `405 Method not allowed` berarti endpoint ditemukan (karena endpoint hanya menerima POST). Hasil 404 berarti file `api/telegram.js` belum berada di root deployment atau belum ter-deploy.

## Keamanan
Jangan pernah menaruh token Telegram di `index.html`. Token lama yang pernah dibagikan harus di-revoke melalui @BotFather dan diganti token baru.
