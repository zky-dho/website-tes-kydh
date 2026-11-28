# rizkyridho90 — Website Toko Sederhana

Website satu halaman (HTML + CSS + JavaScript biasa, tanpa framework) yang berfungsi sebagai
tampilan dan penambah kepercayaan untuk calon pembeli. Tidak ada produk, hanya perkenalan,
alasan percaya, cara pesan, dan kontak.

## Isi folder

```
rizkyridho90/
├── index.html          halaman utama
├── css/style.css       semua gaya & animasi
├── js/main.js          animasi muncul saat scroll + tahun otomatis
├── fonts/              taruh Dokdo-Regular.ttf di sini
├── assets/
│   ├── karakter-buku.png   karakter pegang buku (latar transparan)
│   ├── profil.mp4 / .png   foto profil si rambut oranye (bulat)
│   ├── thumbnail.mp4 / .png  banner dev@kydh.my.id (png dipakai sebagai thumbnail share)
│   └── favicon.ico, favicon-16.png, favicon-32.png, apple-touch-icon.png, icon-192.png
└── README.md
```

## Yang sudah diterapkan

- Nama/username: **rizkyridho90**
- Karakter pegang buku: latar transparan, melayang naik-turun pelan dan bergeser kiri-kanan halus.
  Gambarnya sendiri tidak diubah sama sekali.
- Latar putih kotak-kotak yang bergerak pelan.
- Foto profil dan favicon: si rambut oranye, bentuk bulat, latar transparan.
- Thumbnail: banner **dev@kydh.my.id** (tampil di halaman dan saat link dibagikan).
- Kontak: email `dev@kydh.my.id` dan WhatsApp Business `https://wa.me/6283150282642`.
- Font: **Dokdo Regular**.
- Mendukung HP, dan menghormati pengaturan "kurangi gerakan" di perangkat.

## Font Dokdo

File font belum ikut terkirim. Letakkan `Dokdo-Regular.ttf` di folder `fonts/`.
Kalau belum ada, website otomatis memakai Dokdo dari Google Fonts.

## Cara melihat di komputer

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
cd rizkyridho90
python3 -m http.server 8080
# buka http://localhost:8080
```

## Cara deploy (pilih salah satu, semuanya gratis)

**Netlify (paling cepat)**
1. Buka https://app.netlify.com/drop
2. Seret folder `rizkyridho90` ke halaman itu.
3. Selesai, Anda dapat link publik. Domain sendiri bisa dipasang di menu *Domain settings*.

**Cloudflare Pages**
1. Pages → *Create project* → *Upload assets*.
2. Unggah folder ini, lalu *Deploy*.

**GitHub Pages**
1. Buat repository, unggah semua isi folder (index.html harus di paling atas).
2. *Settings → Pages →* pilih branch `main`, folder `/ (root)`.

**Vercel**
1. Import repository, atau jalankan `npx vercel` di dalam folder ini.
2. Framework: *Other*. Tidak perlu build command.

## Setelah online

Ubah alamat gambar thumbnail jadi alamat penuh agar tampil sempurna saat dibagikan, misalnya:

```html
<meta property="og:image" content="https://domain-anda.com/assets/thumbnail.png">
```

(ada di `index.html`, bagian `<head>`).
