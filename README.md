# 🌙 langit malam milik aliaa

langit malam yang hidup, dari hafizz buat sayang tercinta, aliaa (yang suka bulan).
dimulai sejak **10 november 2025**.

## 🔗 live demo

**https://muhzarx.github.io/bulan-aliaa/**

buka di hp, nyalakan suaranya, lalu **tahan bulannya** sampai menyala 🎧

## fitur

- 🌙 bulan digambar dengan fase **asli** malam ini, lengkap dengan info "purnama berikutnya N hari lagi"
- ✋ pembuka: tahan bulan yang redup sampai bersinar, musik youtube ikut mulai (tombol ♪ untuk jeda)
- ✨ langit hidup: bintang berkedip dengan efek parallax, bintang jatuh, awan tipis, aurora lembut
- 💗 sentuh bulan: bulan tersipu dan menyampaikan pesan
- 🌠 sentuh langit: muncul bintang dan satu harapan dari hafizz
- ⭐ rasi bintang berisi 6 bintang yang menyala saat disentuh:
  - **bulan malam kita**: fase bulan pada 10 november 2025, plus garis waktu yang bisa digeser untuk melihat bulan di setiap hari sejak jadian, dan hitungan hari, jam, menit, detik
  - **kenapa sayang**: kartu alasan yang bisa dibalik
  - **ramalan bulan**: tanya bulan, jawabannya acak
  - **buka kalau...**: surat untuk kangen, sedih, susah tidur, dan kesal
  - **ikrar di bawah bulan**: sentuh untuk menyegel tiap janji
  - **surat bulan**: surat dengan efek ketik
- 🌕 penutup: setelah semua bintang menyala, garis rasi tersambung dan bulan berubah jadi purnama
- 📷 menu potret kita (muncul otomatis kalau `foto` di `CONFIG` diisi)

## deploy ke github pages

```bash
git init
git add .
git commit -m "langit malam untuk aliaa"
git branch -M main
git remote add origin https://github.com/Muhzarx/bulan-aliaa.git
git push -u origin main
```

lalu di github: **settings → pages → deploy from a branch → `main` / `(root)` → save**.

> nama repo `bulan-aliaa` hanya contoh. kalau pakai nama lain, ganti link live demo di atas.

## ubah isi

semua teks, tanggal, id lagu, dan foto ada di bagian `CONFIG` paling atas `script.js`.

untuk menambah foto, buat folder `foto/`, taruh gambarnya, lalu isi:

```js
foto: [["foto/1.jpg", "pertama kali jalan bareng"], ["foto/2.jpg", "senyum sayang"]],
```

## struktur

```
index.html   → kerangka halaman
style.css    → tampilan langit malam
script.js    → bulan, bintang, interaksi + isi teks (CONFIG)
```

dibuat dengan 💗 oleh hafizz.
