# Flowers for Nina

Hadiah web 3D interaktif yang dibuat khusus untuk Nina.

## Fitur Utama
- **7 Jenis Bunga dalam 1 Buket**: Stargazer Lily, Mawar (blush, crimson, cream), Bunga Matahari, Tulip (coral, lilac), Daisy, Lavender, dan Hydrangea, lengkap dengan kertas bungkus, pita, serta kupu-kupu biru Morpho.
- **Detail Teks Berwarna saat Zoom In**: Setiap kelopak, pita, dan kupu-kupu tersusun dari karakter teks berwarna (`lily[]bloom[]`, `rose[]nina[]`, `for_nina[]ribbon[]`, `sunflower[]`, `tulip[]bloom[]`, `daisy[]`, `lavender[]`, `hydrangea[]`, `morpho[]`).
- **Easter Egg (Buket -> Taman Bunga -> Bentuk Love)**: Klik buketnya atau tekan tombol **Mekarkan Semua Bunga** untuk melarutkan kertas bungkus, menyebarkan bunga menjadi taman 3D, lalu merangkainya membentuk Love beserta pesan personal.

## Lagu "Capital Letters"
- File lagu ada di `public/audio/capital-letters.mp3` (ikut ter-build ke `dist/audio/`).
- Lagu diputar pertama kali saat tombol **Buka Buket** diklik, langsung dari menit **1:54** (detik ke-114).
- Setelah lagu habis, lagu kembali ke menit **0:00** (elemen `<audio>` memakai `loop`), lalu berputar terus dari awal.
- Pengaturan ada di `src/config/gift.ts`:
  ```ts
  audio: {
    // BASE_URL mengikuti base Vite: "/" saat dev, "/fornina-5/" saat build GitHub Pages
    mp3Path: `${import.meta.env.BASE_URL}audio/capital-letters.mp3`,
    startTime: 114,                 // 1:54
    endTime: null,                  // null = putar sampai habis lalu loop dari 0:00
    fadeInSeconds: 2.2,
    volume: 0.72,
  }
  ```
- `new Audio().play()` dipanggil sinkron di dalam handler klik supaya autoplay policy iOS Safari tetap mengizinkan lagu diputar.
- Jika file MP3 tidak ada, aplikasi otomatis memutar musik ambient piano/synth lembut.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Deploy ke GitHub Pages
- Repo: `https://github.com/aidilnr6-create/fornina-5`
- Situs: `https://aidilnr6-create.github.io/fornina-5/`
- QR bentuk hati (merah): `https://aidilnr6-create.github.io/fornina-5/qr-heart.png` (file lokal `qr/fornina-5-heart-qr.png`)
- `npm run build` memakai base `/fornina-5/` (lihat `vite.config.ts`); `npm run dev` tetap di `/`.
- Isi branch `main` = hasil build (`dist/`) siap sajikan; kode sumber ada di branch `source`.

