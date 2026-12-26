# Portfolio — Genius Aleri Readyane

Website portofolio statis menggunakan HTML, CSS, dan JavaScript murni.

## Menjalankan website
1. Ekstrak folder/ZIP.
2. Buka `index.html` di browser.
3. Untuk pengalaman terbaik, jalankan melalui VS Code Live Server atau hosting statis.

## Mengganti foto profil
1. Siapkan foto profil berbentuk JPG atau PNG.
2. Letakkan di folder `assets`.
3. Ubah nama file menjadi `profile.jpg`.
4. Jika memakai nama atau format lain, ubah `src="assets/profile.jpg"` pada `index.html`.

Jika foto belum ada, website otomatis menampilkan placeholder berinisial GA.

## Mengubah data kontak dan pesan WhatsApp
Buka `script.js`, lalu edit objek `CONFIG` di bagian paling atas:
- `whatsappNumber`: nomor internasional tanpa tanda plus/spasi.
- `whatsappMessage`: pesan otomatis ketika tombol WhatsApp ditekan.
- `email`: alamat email untuk fitur salin email.

## Mengubah isi proyek
Seluruh detail modal proyek ada pada objek `projectDetails` di `script.js`.
Kartu proyek, kategori filter, teks profil, pengalaman, dan skill dapat diedit langsung di `index.html`.

## Mengganti level skill
Pada `index.html`, cari bagian `skill-track` dan ubah nilai CSS `--level`.
Contoh: `style="--level:34%"`.

## CV
Tombol unduh CV belum ditambahkan karena file CV belum tersedia. Setelah CV dibuat, tombol unduh dapat ditambahkan dengan menautkan file PDF di folder `assets`.

## Deploy ke GitHub Pages
1. Buat repository GitHub baru.
2. Upload seluruh isi folder ini (index.html, style.css, script.js, README.md, assets).
3. Buka Settings → Pages.
4. Pada Build and deployment, pilih Deploy from a branch.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses deployment selesai; GitHub akan menampilkan URL website.

## Catatan
- Website tidak membutuhkan framework atau backend.
- Google Fonts memerlukan koneksi internet. Jika offline, website menggunakan font fallback.
- Detail proyek ditulis sebagai ringkasan berdasarkan informasi yang telah dikonfirmasi. Tambahkan screenshot/topologi dan hasil nyata proyek jika ingin memperkuat studi kasus.
