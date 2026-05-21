# KONTEKS PROYEK — Landing Page Rebuild
## KontenStudioAI · /promo-affiliator
## File ini untuk GitHub Copilot · Baca semua sebelum mulai coding

---

## 1. APA YANG SEDANG DIKERJAKAN

Kamu diminta melakukan **copy rewrite dan structural update** pada landing page `/promo-affiliator` dari platform KontenStudioAI. Ini bukan redesign visual dari nol — ini adalah perubahan teks, urutan section, dan beberapa penambahan elemen copy.

**Stack yang dipakai:** React + TypeScript + Vite (berdasarkan info produk)
**Tujuan bisnis:** Meningkatkan konversi penjualan ke affiliator TikTok Shop dan Shopee yang sudah aktif tapi komisinya stagnan (disebut "Tipe A - Affiliator Frustrasi")

---

## 2. TARGET AUDIENCE — SANGAT PENTING DIBACA

Semua copy di LP ini harus ditulis untuk satu persona spesifik:

**"Affiliator Frustrasi" (Tipe A)**
- Sudah aktif 1–6 bulan sebagai affiliator TikTok Shop / Shopee
- Upload 3–10 produk per hari secara manual
- Komisi ada tapi kecil dan tidak tumbuh
- Sudah kerja keras tapi merasa ada yang salah
- Pain utama: tidak bisa scale karena produksi konten terlalu lambat
- Motivasi: mau komisi lebih besar tanpa harus kerja jauh lebih keras
- Bukan pemula total, bukan pro yang sudah sukses besar

**Implikasi untuk semua copy:**
- Jangan edukasi tentang apa itu affiliasi — mereka sudah tahu
- Jangan terlalu teknis tentang AI — mereka mau hasil, bukan teknologi
- Gunakan tone seperti teman yang memahami, bukan sales yang menjual
- Kalimat "bukan salah kamu" adalah framing yang harus ada di setiap pain point

---

## 3. PRINSIP COPY — WAJIB DIIKUTI

### Prinsip utama: "20 detik elevator pitch"
Orang memutuskan beli atau pergi dalam 20 detik pertama. Setiap section harus punya satu tugas. Kalau section tidak mendorong orang ke tombol beli — potong atau perkecil.

### Urutan emosi yang harus diikuti LP:
1. **Identifikasi** → orang merasa "ini tentang gue"
2. **Dipahami** → orang merasa "mereka ngerti masalah gue"
3. **Harapan** → orang melihat solusi yang masuk akal
4. **Keyakinan** → bukti bahwa ini berhasil
5. **Aksi** → CTA yang tidak terasa berisiko

### Jangan lakukan:
- Jangan mulai dengan penjelasan produk sebelum menyentuh pain
- Jangan gunakan headline yang product-centric di atas fold
- Jangan letakkan CTA pertama sebelum orang punya alasan untuk beli
- Jangan gunakan kata "kami" dan "produk kami" terlalu sering — gunakan "kamu" lebih banyak
- Jangan buat FAQ lebih dari 3 item

---

## 4. STRUKTUR SECTION YANG HARUS DIIMPLEMENTASI

Urutan dari atas ke bawah:

```
[A] HERO (above the fold)
[B] SOCIAL PROOF MICRO (1 baris)
[C] DEMO VISUAL
[D] PAIN SECTION
[E] MID-PAGE CTA + ROI
[F] WORKFLOW + 6 TOOLS
[G] TESTIMONI
[H] TABEL PERBANDINGAN + PRICING
[I] GARANSI + CTA FINAL + FAQ
[J] CLOSING STATEMENT
```

Detail masing-masing section ada di Bagian 5 di bawah.

---

## 5. COPY PER SECTION — COPY PASTE LANGSUNG

### [A] HERO — Above the Fold

**Eyebrow tag (kecil, di atas headline):**
```
Tools WAJIB Affiliator & Dropshipper
```

**Headline utama — GANTI dari versi sekarang:**
```
Sudah posting tiap hari.
Sudah coba berbagai produk.
Tapi komisimu masih segitu-segitu aja?
```
*Styling: baris ketiga diberi warna aksen (oranye/merah), font besar, bold*

**Sub-headline — tepat di bawah headline:**
```
Bukan karena kamu kurang rajin.

Yang menang di affiliasi bukan yang paling rajin — yang paling produktif.
Dan bottleneck produktivitas kamu ada di satu tempat yang mungkin belum pernah kamu sadari.
```

**Proposition statement — di bawah visual:**
```
KontenStudioAI mengubah 1 foto supplier biasa menjadi 
foto model AI + script + caption dalam ~2 menit.

50 produk sehari. Sendirian. Tanpa freelancer. Tanpa desainer.
```

**CTA button text:**
```
Mulai Sekarang · Rp 149.000 Sekali Bayar
```

**Trust micro-copy di bawah CTA button:**
```
✔ Unlimited produk  ✔ Sekali bayar selamanya  ✔ 6 AI tools  ✔ ~2 menit per produk
✔ Garansi 7 hari uang kembali
```
*PENTING: Tambahkan "Garansi 7 hari uang kembali" di baris ini — ini baru, belum ada sebelumnya*

---

### [B] SOCIAL PROOF MICRO — Satu baris horizontal

```
[5 avatar foto profil] · 500+ affiliator aktif · ⭐ 4.8/5 · 15.000+ konten di-generate
```
*Layout: flex row, centered, font kecil, warna muted. Jangan buat section besar untuk ini.*

---

### [C] DEMO VISUAL — Before/After

**Headline section:**
```
1 foto dari Shopee → 4 foto model AI berbeda dalam 30 detik.
```

**Sub-headline:**
```
Semua ini dari foto supplier yang sama yang dikirim ke ribuan affiliator lain.
Bedanya: versi milikmu tidak bisa dikopi siapapun.
```

**Visual yang dibutuhkan:**
- Layout: foto supplier kecil di kiri → panah dengan label "~30 detik" → 4 foto model AI di kanan
- Di bawah 4 foto AI: label style masing-masing (Cafe Aesthetic, Selfie di Mobil, Mirror Selfie, Outdoor Nature)
- Badge di bawah grid: "8 style preset siap pakai · variasi unlimited"

**Callout box di bawah visual:**
```
↻ Tinggal upload → klik → jadi. Ulangi tanpa batas.
50 produk? 100 produk? Tinggal upload, generate, posting.
```

---

### [D] PAIN SECTION — Dark background section

**Opening pain section — TAMBAHKAN sebelum pain items yang ada sekarang:**
```
Ini bukan soal kamu kurang usaha.

Ini soal sistem produksi konten yang belum bisa scale.
Dan itu bukan salah kamu — memang belum ada tools yang 
benar-benar dibuat untuk volume affiliator.

Sampai sekarang.
```

**Pain item 1 — PERBARUI:**

Headline:
```
Bikin konten 1 produk = 30–60 menit. Mau promosi 50 produk? 25–50 jam??
```

Body:
```
Foto, edit, bikin script, tulis caption, rekam voiceover: 
semuanya manual per produk. Nggak mungkin scale dengan cara ini.
→ Produksi konten terlalu lambat. Produk yang bisa dipromosikan terbatas.
```

*Tambahkan italic quote di bawah body:*
```
"Bukan karena kamu malas. Tapi karena 1 orang tidak mungkin 
handle volume ini secara manual."
```

**Pain item 2 — PERBARUI:**

Headline:
```
Bukan salah kamu — supplier memang kirim foto yang sama 
ke ribuan affiliator lain.
```

Body:
```
Mereka kirim 3–5 foto ke semua reseller dan affiliator mereka. 
Orang scroll TikTok dan lihat kontenmu → lihat konten orang lain 
→ tampilannya sama persis.
→ Visual pasaran, CTR rendah, link affiliasimu tidak diklik.
```

*Tambahkan italic quote:*
```
"Kamu tidak bisa mengubah foto yang supplier kirim. 
Tapi sekarang kamu bisa generate foto yang tidak dimiliki siapapun 
— dari foto yang sama itu."
```

**Pain item 3 — PERBARUI:**

Headline:
```
Hire freelancer untuk 50 produk? Rp 5–10 juta per bulan.
```

Body:
```
Foto Rp 100rb/produk × 50 = Rp 5jt. 
Belum caption, script, voiceover.
→ Budget tidak realistis untuk affiliator yang belum di angka itu.
```

*Tambahkan italic quote:*
```
"Bukan soal tidak mau keluar uang — soal ROI-nya tidak masuk akal 
kalau komisi masih di level ini."
```

**Closing pain section — PERTAHANKAN tapi perbarui:**
```
Rumus affiliator simpel:
Lebih banyak produk × konten unik = lebih banyak komisi.

Masalahnya: bikin "konten unik" untuk "banyak produk" itu yang susah.
Sampai sekarang.
```

---

### [E] MID-PAGE CTA + ROI KALKULASI — SECTION BARU, TAMBAHKAN DI SINI

*Ini adalah section baru yang harus ditambahkan setelah pain section. Belum ada di LP sekarang.*

```
Rp 149.000.

Komisi 1 produk fashion di TikTok Shop: rata-rata Rp 15.000–50.000 per sale.
Kamu balik modal dari 3–10 sale pertama.

Setelah itu — setiap foto AI yang kamu pakai, setiap script yang kamu 
generate, setiap caption yang keluar — profit murni. Selamanya.

Tidak ada biaya bulanan. Tidak ada per-generate fee. 
Satu bayar, pakai unlimited.
```

**CTA button:**
```
Dapatkan Akses — Rp 149.000 Sekali Bayar
```

**Micro-copy di bawah CTA:**
```
Garansi 7 hari uang kembali · Langsung aktif setelah bayar
```

---

### [F] WORKFLOW + STATS — Pertahankan struktur, perbarui headline

**Headline section — GANTI:**
```
Produksi konten untuk 50 produk dalam 1 jam, sendirian.
```

**Sub-headline:**
```
Nggak perlu belajar desain. Nggak perlu mikir copywriting. 
Upload foto produk → AI langsung kerjain semuanya. 
Per produk ~2 menit. Kamu tinggal posting.
```

**4 langkah — pertahankan konten yang ada, hanya pastikan timing ada:**
1. Ambil foto produk dari supplier / marketplace — `~10 dtk`
2. Upload → AI generate foto model + style unik — `~30 dtk`
3. Generate script + caption + voiceover sekaligus — `~30 dtk`
4. Download semua → posting + tempel link affiliasi — `~30 dtk`

**Stats row — pertahankan:**
```
~2 mnt per produk  |  30+ produk/jam  |  100+ produk/hari
```

**Kalimat di bawah stats:**
```
Kualitas tetap konsisten dari produk ke-1 sampai ke-100
```

**CTA button setelah workflow:**
```
Mulai Sekarang · Rp 149.000 →
```

---

### [F2] 6 TOOLS SECTION — Perbarui headline saja

**Headline — GANTI:**
```
6 tools = mesin produksi konten affiliator
```

**Sub-headline:**
```
Setiap tools didesain untuk speed & volume: 
bukan buat bikin 1 konten per hari, tapi puluhan.
```

*Konten per tool pertahankan yang ada. Tidak ada yang perlu diubah.*

---

### [G] BONUS TELEGRAM — Pertahankan, tidak ada yang diubah

---

### [H] TABEL PERBANDINGAN — Perbarui headline

**Headline — GANTI:**
```
Apa yang biasa affiliator habiskan per bulan — bandingkan sendiri.
```

*Isi tabel pertahankan yang ada.*

**Box highlight di bawah tabel — GANTI:**
```
Investasi affiliator cerdas:

Rp 149.000
SEKALI BAYAR. AKSES SELAMANYA.

Balik modal dari 1 komisi. Sisanya profit.
```

**Kalimat urgency di bawah box:**
```
Harga launch ini bisa naik kapan saja setelah batch awal habis.
```

---

### [I] PRICING CARD + GARANSI — Perbarui garansi

**Headline section:**
```
Satu Harga, Tanpa Biaya Bulanan
```

**Garansi — GANTI dari versi sekarang:**

Hapus:
```
Jika tools tidak sesuai ekspektasi, hubungi kami dan kami akan bantu sampai kamu puas dengan hasilnya.
```

Ganti dengan:
```
Garansi 7 Hari Uang Kembali

Coba selama 7 hari. Kalau hasil AI-nya tidak sesuai ekspektasi kamu, 
hubungi kami dan kami kembalikan 100% pembayaranmu. Tanpa pertanyaan.
```

**CTA button:**
```
Beli Sekarang — Rp 149.000
```

**Micro-copy di bawah CTA:**
```
Pembayaran aman via Pakasir. Transfer bank & e-wallet tersedia.
✔ Sekali bayar, akses selamanya  ✔ Tidak ada biaya bulanan  ✔ Langsung aktif setelah pembayaran
```

*Tambahkan logo payment methods yang familiar: GoPay, OVO, DANA, BCA, Mandiri — tepat di atas atau di bawah tombol*

---

### [I2] FAQ — Kurangi jadi 3, ganti urutan

Pertahankan hanya 3 FAQ paling kritis ini (hapus yang lain atau pindah ke halaman terpisah):

**1.**
```
Q: Bisa dipakai untuk produk affiliasi dari platform mana aja?
A: Ya — TikTok Shop, Shopee, Tokopedia, Instagram, semua platform affiliasi yang ada.
```

**2.**
```
Q: Ini bayar sekali aja? Nggak ada biaya bulanan?
A: Tidak ada. Rp 149.000 sekali bayar, akses selamanya. 
   Tidak ada subscription, tidak ada hidden fee apapun.
```

**3.**
```
Q: Saya nggak ngerti AI / teknologi. Bisa pakai?
A: Bisa. Upload foto → klik → jadi. Tidak perlu skill desain atau 
   teknologi apapun. Produk pertama bisa di-generate dalam 2 menit 
   setelah akses aktif.
```

---

### [J] CLOSING STATEMENT — Perbarui

**GANTI seluruh closing section dengan ini:**

```
Ini bukan soal skill. Ini soal VOLUME.

Affiliator yang upload 100 produk/hari vs 5 produk/hari: 
siapa yang lebih banyak dapat komisi?

Kamu sudah tahu jawabannya.
Dan kamu sudah tahu apa yang selama ini jadi hambatannya.

Tools ini mengubah kamu dari 3–5 produk/hari menjadi 
50–100+ produk/hari dengan konten berkualitas.
```

**Final CTA:**
```
⚡ Mulai Sekarang · Rp 149.000 →
```

**Micro-copy di bawah CTA terakhir:**
```
Langsung aktif setelah bayar. Produk pertama bisa di-generate dalam 2 menit.
```

---

## 6. PERUBAHAN TEKNIS YANG DIPERLUKAN

### Yang harus ditambah:
1. **Section baru [E]** — Mid-page CTA + ROI kalkulasi, letakkan setelah pain section
2. **Garansi 7 hari** — update teks di pricing card dan di trust micro-copy hero
3. **Logo payment methods** — tambahkan di area checkout/CTA final
4. **Italic quote** — tambahkan di dalam setiap pain item (styling berbeda dari body text)

### Yang harus diubah:
1. **Headline hero** — ganti total (lihat bagian A)
2. **Sub-headline hero** — ganti total (lihat bagian A)
3. **Trust micro-copy hero** — tambahkan "Garansi 7 hari uang kembali"
4. **Opening pain section** — tambahkan paragraf baru di awal
5. **Headline setiap pain item** — update sesuai copy di atas
6. **Garansi text** — ganti dari "bantu sampai puas" ke "7 hari uang kembali"
7. **Closing statement** — ganti total (lihat bagian J)
8. **FAQ** — kurangi dari 6 item menjadi 3 item saja

### Yang tidak perlu diubah:
- Warna, font, dan visual design keseluruhan
- Struktur dan konten 6 tools section
- Bonus Telegram section
- Isi tabel perbandingan harga
- Pricing card (hanya garansi yang diubah)
- Form checkout
- Animasi dan interaksi yang sudah ada

---

## 7. CARA MENGGUNAKAN FILE INI DI COPILOT

### Opsi A — Paste sebagai context di awal sesi:
1. Buka VS Code dengan proyek LP
2. Buka GitHub Copilot Chat (Ctrl+Shift+I atau Cmd+Shift+I)
3. Paste seluruh file ini sebagai pesan pertama
4. Lanjutkan dengan: "Mulai dari Section A (Hero). Tunjukkan saya komponen yang perlu diubah dan berikan kode perubahannya."

### Opsi B — Gunakan sebagai file referensi:
1. Simpan file ini sebagai `COPILOT_CONTEXT.md` di root proyek
2. Di Copilot Chat, ketik: `#file:COPILOT_CONTEXT.md` untuk menyertakannya
3. Lalu minta: "Berdasarkan context file ini, buka komponen hero dan update copy-nya"

### Opsi C — Per section, satu per satu:
Kalau ingin lebih terkontrol:
1. Buka komponen yang ingin diubah di editor
2. Paste hanya bagian yang relevan dari file ini
3. Minta Copilot: "Update teks di komponen ini sesuai copy yang saya berikan. Jangan ubah struktur, styling, atau logika — hanya teks."

### Prompt yang bisa dipakai di Copilot:

**Untuk memulai:**
```
Saya sedang rebuild landing page /promo-affiliator untuk KontenStudioAI. 
Target audience adalah affiliator TikTok Shop/Shopee yang sudah aktif tapi 
komisinya stagnan. Saya punya context file lengkap berisi semua copy baru 
dan instruksi perubahan. Minta kamu membaca context ini dulu sebelum mulai: 
[paste context di sini]
```

**Untuk setiap section:**
```
Sekarang kerjakan Section [A/B/C/dst]. Buka komponen yang relevan, 
tunjukkan saya bagian yang perlu diubah, dan berikan kode perubahannya. 
Jangan ubah struktur, styling, atau logika — hanya update teks sesuai 
copy yang sudah saya berikan di context.
```

**Untuk verifikasi:**
```
Sebelum ke section berikutnya, review perubahan yang baru dibuat. 
Pastikan: (1) tidak ada teks lama yang tertinggal, (2) tone-nya 
konsisten dengan target audience Tipe A, (3) tidak ada elemen 
yang tidak disengaja ikut berubah.
```

---

## 8. CHECKLIST SEBELUM DEPLOY

Sebelum push ke production, pastikan semua ini sudah benar:

- [ ] Headline hero sudah diganti (cek: tidak ada kata "Upload puluhan produk" di hero)
- [ ] Sub-headline hero sudah diganti (cek: ada kalimat "Bukan karena kamu kurang rajin")
- [ ] Trust micro-copy hero sudah ada "Garansi 7 hari uang kembali"
- [ ] Opening pain section sudah ada paragraf "Ini bukan soal kamu kurang usaha"
- [ ] Setiap pain item sudah ada italic quote "bukan salah kamu / bukan karena kamu malas"
- [ ] Section [E] mid-page CTA sudah ditambahkan setelah pain section
- [ ] Garansi text sudah diganti ke "7 hari uang kembali tanpa pertanyaan"
- [ ] Logo payment methods sudah ditambahkan di area checkout
- [ ] FAQ sudah dikurangi jadi 3 item
- [ ] Closing statement sudah diganti
- [ ] Test di mobile — semua teks terbaca, tidak ada yang terpotong
- [ ] Test CTA buttons — semua mengarah ke form checkout yang benar

---

*File ini dibuat sebagai panduan implementasi untuk developer/Copilot.*
*Jangan modifikasi copy tanpa alasan yang jelas — setiap kata dipilih berdasarkan psikografi target audience.*
