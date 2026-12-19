# Flowers for Nina

Hadiah web 3D interaktif yang dibuat khusus untuk Nina.

## Fitur Utama
- **7 Jenis Bunga dalam 1 Buket**: Stargazer Lily, Mawar (blush, crimson, cream), Bunga Matahari, Tulip (coral, lilac), Daisy, Lavender, dan Hydrangea, lengkap dengan kertas bungkus, pita, serta kupu-kupu biru Morpho.
- **Detail Teks Berwarna saat Zoom In**: Setiap kelopak, pita, dan kupu-kupu tersusun dari karakter teks berwarna (`lily[]bloom[]`, `rose[]nina[]`, `for_nina[]ribbon[]`, `sunflower[]`, `tulip[]bloom[]`, `daisy[]`, `lavender[]`, `hydrangea[]`, `morpho[]`).
- **Easter Egg (Buket -> Taman Bunga -> Bentuk Love)**: Klik buketnya atau tekan tombol **Mekarkan Semua Bunga** untuk melarutkan kertas bungkus, menyebarkan bunga menjadi taman 3D, lalu merangkainya membentuk Love beserta pesan personal.

## Menambahkan Lagu "Capital Letters"
1. Salin file MP3 milikmu ke folder:
   `public/audio/capital-letters.mp3`
2. (Opsional) Jika ingin memutar bagian reff saja, edit `startTime` dan `endTime` di `src/config/gift.ts`:
   ```ts
   audio: {
     mp3Path: '/audio/capital-letters.mp3',
     startTime: 48, // mulai dari detik ke-48
     endTime: 96,   // ulang lagi setelah detik ke-96 (atau null untuk sampai habis)
     fadeInSeconds: 2.2,
     volume: 0.72,
   }
   ```
3. Jika file MP3 belum ditaruh, aplikasi otomatis memutar musik ambient piano/synth lembut.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Build untuk Deploy (Vercel / Netlify / GitHub Pages)
```bash
npm run build
```
Hasil siap deploy ada di folder `dist/`.
