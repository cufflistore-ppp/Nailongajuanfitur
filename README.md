# NAILONG DIGITAL — AJUKAN FITUR V2.00.0

Website pengajuan fitur NAILONG DIGITAL. Pengajuan tetap disimpan ke Firebase Realtime Database dan lampiran diunggah ke Firebase Storage. Notifikasi Telegram dikirim langsung dari browser mengikuti pola pengiriman CUFFLI STORE.

## Konfigurasi Telegram
1. Buat token bot BARU melalui @BotFather. Jangan gunakan token yang pernah dibagikan atau terekspos.
2. Buka `index.html`, cari bagian `KONFIGURASI TELEGRAM V2.00.0`.
3. Ganti `ISI_TOKEN_BOT_BARU_DI_SINI` dengan token baru.
4. Chat ID sudah diatur ke `8775660112`.
5. Buka chat bot Telegram dan kirim `/start`.
6. Upload ulang isi folder ini ke project Vercel yang sama lalu deploy.

PENTING: metode browser langsung ini mengikuti pola CUFFLI STORE, tetapi token bot akan terlihat oleh siapa pun yang membuka source website. Untuk keamanan, gunakan bot khusus dengan izin terbatas dan rotasi token jika bocor. Jangan pernah memakai token utama/pribadi.

## Firebase
Konfigurasi Firebase di `index.html` dipertahankan dari ZIP sumber. Pastikan `databaseURL` di `firebaseConfig` sudah diisi dengan URL Realtime Database yang benar dari Firebase Console. Anonymous Authentication, Realtime Database, dan Storage harus aktif serta rules mengizinkan pengguna anonim yang terautentikasi mengirim pengajuan dan mengunggah lampiran.

## Deploy Vercel
Upload ISI folder `Nailongajuanfitur-main` ke project Vercel yang sama (jangan upload folder pembungkus). `index.html` harus berada di root project.


## Ikon
Ikon pada antarmuka menggunakan Font Awesome (`fa-solid` / `fa-...`), bukan emoji. Notifikasi Telegram berupa teks biasa tanpa emoji karena Telegram tidak merender kelas ikon Font Awesome.
