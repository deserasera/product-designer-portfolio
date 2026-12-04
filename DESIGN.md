---
name: Eldia Desera Product Design Portfolio
description: A restrained editorial portfolio built around product screens and design decisions.
colors:
  paper: "#ffffff"
  ink: "#080808"
  muted: "#727272"
  rule: "#dddddd"
  footer: "#000000"
  footer-muted: "#c4c4c4"
  glacie-accent: "#174871"
  glacie-tint: "#eef5fb"
  miiz-accent: "#660032"
  miiz-tint: "#f8f0f3"
  healder-tint: "#eef8fa"
  easy-cart-accent: "#075734"
  easy-cart-tint: "#edf5ef"
typography:
  page-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", sans-serif'
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  section-heading:
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  subheading:
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
  card-title:
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.15
  body:
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  support:
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: '"DM Mono", monospace'
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  screenshot-crop: "6px"
  work-card: "16px"
  pill: "999px"
spacing:
  related: "8px"
  item: "16px"
  group: "24px"
  column: "32px"
components:
  contact-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    height: "46px"
    padding: "9px 16px"
  comparison-tab:
    textColor: "{colors.muted}"
    height: "44px"
    padding: "8px 12px"
  comparison-tab-active:
    textColor: "{colors.ink}"
  selected-work-card:
    textColor: "{colors.ink}"
    rounded: "{rounded.work-card}"
---

# Design System: Eldia Desera Product Design Portfolio

## Overview

Portofolio ini memakai pendekatan editorial yang tenang. Judul tegas, body text reguler, dan ruang putih memberi tempat untuk screenshot serta keputusan desain. Identitas setiap proyek terlihat dari material produknya dan aksen warna yang dipakai secukupnya.

Di homepage, prioritaskan perkenalan dan Selected Work agar pengunjung cepat sampai ke proyek. Di halaman proyek, bantu pembaca memahami **apa produknya, apa kontribusinya, dan apa yang berubah**. Dukung cerita dengan gambar, prototipe, atau contoh interaksi yang bisa diperiksa langsung.

## Colors

| Peran | Pemakaian |
| --- | --- |
| Paper dan ink | Latar putih, judul hitam, body copy dan penjelasan dalam warna ink. |
| Muted | Metadata, caption, dan status pendukung. Pertahankan kontras dengan permukaan di belakangnya. |
| Rule | Garis pemisah tipis untuk mengelompokkan konten, menandai batas section, atau memberi dasar pada tab. |
| Aksen proyek | Garis tab aktif, focus ring, node yang dipilih, dan detail interaktif lain yang perlu dibedakan. |
| Tint proyek | Latar lembut pada Selected Work dan surface yang memang membantu mengelompokkan konten. |
| Footer | Surface hitam, judul dan action putih, copy sekunder abu terang. |

Glacié memakai navy dan biru es, MiiZ memakai burgundy dan rose lembut, Healder memakai tint aqua, dan Easy Cart memakai hijau tua dengan tint hijau. Gunakan satu keluarga aksen dalam satu tampilan. Untuk state aktif, padukan warna dengan perubahan yang terlihat seperti underline atau bobot tipe.

## Typography

Gunakan skala per peran dari [typography.css](src/styles/typography.css). Angka di bawah adalah padanan pada ukuran dasar 16 px.

| Peran | Desktop | Mobile ≤700 px | Bobot |
| --- | ---: | ---: | ---: |
| Judul halaman proyek | 64 px | 40 px | 700 |
| Judul section | 40 px | 28 px | 700 |
| Subjudul atau heading journey | 28 px | 22 px | 600 |
| Judul item atau kartu | 20 px | 18 px | 600 |
| Intro halaman | 20 px | 18 px | 400 |
| Body | 18 px | 16 px | 400 |
| Kontrol dan navigasi | 16 px | 16 px | 500 |
| Caption, label metadata, dan helper | 14 px | 14 px | 400 |
| Label section yang dibutuhkan | 12 px | 12 px | 500 |

Pakai system sans untuk judul, navigasi, dan paragraf. DM Mono dipakai untuk label section kecil yang punya fungsi. Fustat khusus komponen interaktif MiiZ. Nilai metadata juga bisa memakai 700, mengikuti komponen Project details.

Judul utama case study memakai H2 dengan skala section, termasuk semua tujuan utama di *On this page*. Heading yang menjelaskan bagian dari H2 memakai H3 dengan skala subjudul. Judul kartu fitur atau butir temuan memakai skala item, dengan level heading yang mengikuti struktur bagiannya. Tampilkan satu judul per topik. Label tab aktif sudah menamai panel yang dibukanya.

Hero homepage dan judul Contact memakai skala display. Heading Work dan About memakai skala homepage yang sama. Judul proyek di Selected Work tampil satu tingkat lebih kecil dari heading Work.

Line height heading 1.15, body dan intro 1.5, kontrol dan label 1.4. Tracking heading −0.02em. Gunakan 600 untuk penekanan yang benar-benar membantu pembaca memindai paragraf. Judul seperti *From fridge-door shelves to product cards* menjelaskan isi section dengan kalimat yang spesifik.

## Layout

- **Grid utama.** Gutter 40 px di desktop dan 20 px pada lebar 700 px ke bawah. Lebar halaman maksimal 1280 px, termasuk kolom navigasi pada desktop lebar. Di case study, hero, section, frame media, dan paragraf utama mengikuti tepi kolom konten yang sama. Teks dalam komponen dua kolom mengisi kolomnya sendiri.
- **Ritme.** Gunakan 8 px antara elemen terkait, 16–24 px antara item, dan 24–32 px atau lebih antara kelompok. Beri ruang lebih besar antar-section dibanding jarak di dalamnya. Potong ruang kosong di dalam komponen sebelum mengecilkan ukuran teks.
- **Homepage.** Header yang mudah dipindai, hero, Selected Work, About, dan Contact. Selected Work memasangkan ringkasan dan hero image, dengan navigasi yang jelas saat panel dipasang sticky. Gunakan alur halaman biasa saat ruang viewport pendek atau saat reduced motion aktif.
- **Case study.** Judul dan intro diikuti hero, lalu satu baris detail proyek di bawahnya. Pada layar kecil, detail proyek memakai dua kolom. Kelompokkan isi berikutnya berdasarkan konteks, kontribusi, bukti desain, dan refleksi.
- **Adaptasi Glacié.** Pada Visual direction, navigasi berada di kiri saat cukup ruang dan di atas panel pada layar sempit. Components memanfaatkan dua atau tiga kolom ketika panel cukup lebar. Before / After menempatkan screenshot di kiri dan catatan di kanan, lalu bertumpuk pada lebar 740 px ke bawah.

## Elevation & Depth

Utamakan ruang putih, perubahan tone, dan divider tipis untuk membedakan kelompok. Foto produk, mockup perangkat, dan screenshot sudah membawa kedalaman visualnya sendiri. Gunakan fokus yang jelas dan warna aktif pada interaksi; sisakan shadow lembut untuk elemen yang memang melayang.

## Shapes

Pakai radius kecil pada crop screenshot (6 px), sudut lebih lembut pada kartu Selected Work (16 px), dan bentuk pill penuh untuk action singkat seperti kontak. Gunakan sudut perangkat asli untuk preview layar utuh. Divider boleh selebar kelompok yang dipisahkan; satu garis cukup untuk satu batas.

## Components

### Header dan navigasi

Saat sebuah section dipasang sticky selama scroll, masukkan judul section ke dalam area sticky yang sama dengan tab dan konten. Jika seluruh area tidak muat di viewport, gunakan alur scroll biasa.

Wordmark menampilkan nama dan peran. Pertahankan Home, Work, About, dan Contact sebagai link sederhana dengan fokus keyboard yang terlihat. Pada case study, *On this page* memakai nama section yang benar-benar ada. Anchor harus berhenti di bawah header.

Pada desktop lebar, *On this page* langsung terlihat di kolom kanan dan tetap di tengah viewport saat halaman digulir. Section aktif memakai teks hitam yang lebih besar dan tebal, sementara link lain abu-abu dan lebih kecil. Pada viewport sempit, tampilkan menu ringkas setelah detail proyek.

### Tombol, tab, dan link

Tombol kontak memakai outline tipis, radius pill, dan tinggi minimum 46 px. Isi teksnya menyebut action atau tujuan. Tab memakai target minimum 44 px. Untuk tab teks seperti Before / After, gunakan underline navy pada pilihan aktif dan satu focus ring yang terlihat saat navigasi keyboard.

### Screenshot dan media

Gunakan aset asli dengan rasio utuh. Hero bisa memakai *cover* selama informasi penting masuk crop. Gunakan *contain* untuk ilustrasi atau screenshot yang harus terlihat lengkap. Crop Key features berfokus pada bagian UI yang sedang dibahas. Gunakan satu frame perangkat untuk layar utuh. Aset yang sudah memiliki frame tampil langsung. Untuk screenshot polos, pasangkan frame yang sesuai dengan rasio dan ukuran layarnya.

### Visual direction dan Key features

Menu Visual direction memperlihatkan topik aktif dengan aksen kecil. Panel Typography mengandalkan jarak dan hierarchy tipe untuk memisahkan sampel. Batang Spacing tetap mewakili nilai ukuran aslinya. Susun spesimen komponen berdampingan ketika komposisi kanan masih tersedia.

Di carousel Key features, ratakan gambar dan caption ke tengah kartu bertumpuk. Kartu aktif tampil di depan. Titik di bawah kartu menunjukkan posisi dan bisa dipilih untuk membuka fitur, dengan swipe dan tombol panah keyboard sebagai navigasi tambahan. Gunakan perpindahan langsung jika pengunjung mengaktifkan *Reduce Motion*.

### Before / After dan preview interaktif

Pilihan Before / After berada di luar screenshot, tepat di atas area screenshot dan catatan. Satu klik atau aktivasi keyboard mengganti keduanya sekaligus. Gunakan ukuran perangkat yang sama pada kedua state, hilangkan caption layar yang mengulang pilihan aktif, dan beri jarak yang stabil saat berpindah state.

Dalam user flow, label step harus cocok dengan preview. Beri ukuran tetap atau ruang yang cukup pada area teks agar screenshot tidak bergeser saat deskripsi berubah. Hubungkan garis ke pusat atau sisi box yang relevan. Pisahkan dashed return line dari alur utama dan sediakan jarak aman terhadap node terdekat.

## Do's and Don'ts

- Pertahankan body copy hitam, reguler, dan mudah dipindai. Pakai judul atau screenshot untuk menonjolkan informasi utama.
- Pilih crop yang memperlihatkan keputusan desain. Hindari frame perangkat ganda, warna latar tambahan di sekitar crop, dan wrapper berlapis.
- Gunakan label English yang singkat dan konsisten di website. Jelaskan action atau hasilnya dengan bahasa konkret. Hindari guide text yang sekadar mengulang fungsi tombol.
- Pakai alt text yang menjelaskan isi layar yang relevan. Beri `alt=""` pada frame dekoratif. Pastikan pilihan aktif tetap bisa dipahami lewat teks, tampilan, dan atribut aksesibilitas.
- Uji dengan mouse dan keyboard pada lebar sekitar 390, 824, dan 1440 px. Periksa overflow, gambar terpotong, keterbacaan kontrol, posisi anchor, dan sinkronisasi screenshot dengan catatan saat interaksi. Uji tampilan reduced motion ketika komponen memakai animasi.
- Saat menambah komponen, ambil nilai tipe dari [typography.css](src/styles/typography.css), warna dasar dari [global.css](src/styles/global.css), dan pola dari komponen serupa sebelum membuat variasi baru.
