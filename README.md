# rizkyridho90 — Website sederhana

Website statis satu halaman untuk profil, informasi, dan kontak. Tidak ada katalog atau produk.

## Isi folder
- `index.html` — struktur halaman.
- `style.css` — tampilan responsif, latar grid bergerak, dan animasi karakter.
- `script.js` — navigasi scroll halus.
- `assets/` — tiga gambar yang diberikan dan font Dokdo-Regular.

## Menjalankan di komputer
1. Ekstrak ZIP.
2. Buka `index.html` di browser.

Untuk pengalaman yang lebih mirip server, jalankan server lokal dari folder ini:
```bash
python -m http.server 8000
```
Lalu buka `http://localhost:8000`.

## Deploy agar bisa diakses publik
**GitHub Pages**
1. Buat repository baru di GitHub.
2. Unggah seluruh isi folder ini (pastikan `index.html` berada di root repository).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu Save.
5. Tunggu proses selesai; GitHub akan menampilkan alamat website publik.

**Netlify**
1. Buka Netlify dan masuk/daftar.
2. Pilih opsi deploy manual / drag and drop.
3. Seret folder hasil ekstrak `rizkyridho90-store` ke area deploy.
4. Netlify akan memberikan URL publik.

## Catatan
- Email menggunakan `mailto:dev@kydh.my.id`.
- WhatsApp Business mengarah ke `https://wa.me/6283150282642`.
- Gambar asli dan GIF disertakan sebagai aset terpisah; tidak diedit.
- Jika ingin memakai domain sendiri, atur domain melalui pengaturan GitHub Pages atau Netlify.
