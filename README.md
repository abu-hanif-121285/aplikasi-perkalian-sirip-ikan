# PERKALIAN SIRIP IKAN

Belajar Perkalian Lebih Mudah, Cepat, dan Menyenangkan!

Aplikasi pembelajaran perkalian kisi untuk siswa kelas 4-6 SD, dibangun dengan React, TypeScript, Vite, Tailwind CSS v4, SVG, dan Motion. Desain petualangan bawah laut mengikuti referensi visual, dengan ilustrasi dan font yang disimpan di proyek.

**Created by Wiyanto Abu Hanif**

## Fitur

- Dashboard dengan progres materi, skor terbaik, jumlah latihan, XP, dan lencana.
- Enam materi berurutan dengan contoh, ilustrasi kisi, tahapan, dan ringkasan.
- Simulasi bilangan bulat 0-9.999, termasuk jumlah digit berbeda dan perkalian dengan nol.
- Mode langkah demi langkah untuk setiap kotak, diagonal, simpanan, dan hasil akhir.
- Mode mandiri dengan isian puluhan, satuan, jumlah diagonal, simpanan, dan jawaban akhir.
- Lima belas soal kuis A-D, koreksi langsung, pembahasan, dan tinjauan jawaban.
- Empat tingkat latihan acak tanpa pengulangan soal berturut-turut.
- Reward sekali per materi/simulasi, XP untuk peningkatan skor kuis dan latihan mandiri, bintang, serta tiga lencana.
- Suara petunjuk melalui Web Speech API, mode terang/gelap, panduan, pengaturan, dan reset progres dengan konfirmasi.
- Tata letak responsif dan preferensi reduced motion.

## Menjalankan Proyek

```sh
npm install
npm run dev
```

Untuk produksi:

```sh
npm run build
npm run preview
```

Unggah seluruh isi `dist/` ke hosting statis. Pengguna akhir cukup membuka URL aplikasi di browser, tanpa instalasi atau akun. Navigasi menggunakan hash sehingga tidak memerlukan konfigurasi server khusus.

## Struktur

- `src/App.tsx`: entry point aplikasi, navigasi, pengaturan, panduan, dan penghargaan.
- `src/lib/lattice.ts`: algoritma kisi, penjumlahan diagonal, validasi, dan generator soal.
- `src/components/Lattice.tsx`: visualisasi SVG dan isian interaktif.
- `src/components/Shared.tsx`: komponen bersama, modal, tabel diagonal, dan perayaan.
- `src/pages/`: dashboard, materi, simulasi, kuis, latihan, dan tentang aplikasi.
- `src/data/`: enam materi dan lima belas soal kuis.
- `src/hooks/useLearning.ts`: penyimpanan, progres, aturan XP, serta lencana.
- `public/`: ilustrasi WebP, font lokal, lisensi font, dan favicon.
- `artwork/`: sumber ilustrasi untuk pengembangan, tidak disertakan dalam build.

## Algoritma

Bilangan pertama ditempatkan di atas kolom, bilangan kedua di sisi kanan baris. Setiap kotak memiliki diagonal dari kiri bawah ke kanan atas, dengan puluhan di segitiga kiri atas dan satuan di segitiga kanan bawah.

Untuk kotak pada baris `r` dan kolom `c`, nilai tempat satuan adalah `10 ** ((kolom - 1 - c) + (baris - 1 - r))`. Nilai puluhan masuk ke diagonal satu tingkat lebih tinggi. Setiap diagonal dijumlahkan dari nilai tempat terendah, ditambah simpanan masuk. Digit hasil adalah `total % 10` dan simpanan keluar adalah `Math.floor(total / 10)`.

Hasil algoritma dibangun dari digit diagonal, bukan sekadar ditampilkan dari perkalian langsung. Perkalian langsung digunakan sebagai pembanding independen dalam pengujian.

## Pengujian

```sh
node scripts/check-math.mjs
npx tsc --noEmit
npm run build
```

Pengujian matematika mencakup lebih dari 100.000 pasangan bilangan, nilai tempat, simpanan, nol, batas input, dan soal acak.

Pengujian browser memerlukan dev server yang sedang berjalan di port 5173:

```sh
npx playwright install --with-deps chromium
node scripts/test-application.mjs
node scripts/screenshots.mjs
```

Pengujian end-to-end memeriksa materi, simulasi kedua mode, semua soal kuis, empat level latihan, reward, penyimpanan, tema, bantuan, reset, dan ukuran layar 320-1440 piksel.

## Penyimpanan dan Suara

Progres tersimpan di `localStorage` pada browser/perangkat yang sama dengan kunci `sirip-ikan-progress-v1`. Pengaturan menggunakan `sirip-ikan-settings-v1`. Data tidak dikirim ke server dan tidak tersinkron antarperangkat. Menghapus data browser atau mereset progres akan menghapus pencapaian lokal.

Pembacaan suara menggunakan suara bahasa Indonesia yang tersedia di browser atau sistem operasi. Jika tidak didukung, aplikasi memberikan pemberitahuan dan semua instruksi tetap dapat dibaca. Tidak ada berkas audio atau layanan suara eksternal yang diperlukan oleh kode aplikasi.

Font Nunito menggunakan SIL Open Font License; lisensi tersedia di `public/fonts/OFL.txt`.
