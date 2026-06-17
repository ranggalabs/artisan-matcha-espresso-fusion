# 🍵 Artisan Matcha Espresso Fusion

A premium, Awwwards-level interactive scrollytelling landing page built with **Next.js 14 (App Router)**, **Framer Motion**, **HTML5 Canvas**, and **Tailwind CSS**.

Experience the harmonious blend of premium stone-ground Uji matcha and bold specialty espresso, suspended in perfect crystalline precision as you scroll.

---

## 🎨 Project Overview (Tentang Project)

Project ini adalah sebuah landing page interaktif mewah bertema **Artisan Matcha Espresso Fusion**. 

Mekanisme utama dari halaman ini adalah **Scroll-Linked Image Sequence Animation**. Saat pengguna melakukan scroll ke bawah, sebuah sekuens gambar berisi 120 frame berkualitas tinggi yang menunjukkan segelas es kopi matcha akan bertransisi secara dinamis:
1. Dimulai dari kondisi gelas kopi statis yang sempurna di bagian atas halaman.
2. Perlahan pecah dan melayang (*exploded state*) dengan es batu dan cipratan liquid kopi serta matcha yang melayang di udara saat di-scroll.
3. Kembali menyatu secara presisi jika pengguna melakukan scroll ke atas kembali (mendukung navigasi dua arah secara instan dan mulus).

Desain dirancang dengan estetika **minimalis mewah (luxury minimalist)** menggunakan latar belakang void hitam pekat (`#050505`), tipografi **Inter** yang bersih dan rapat, serta pencahayaan ambient redup (hijau matcha & cokelat espresso) untuk memperkuat kesan premium.

---

## ✨ Key Features (Fitur Utama)

1. **Scroll-Linked Canvas Sequence**: Menggambar frame-by-frame dari 120 gambar WebP terkompresi secara dinamis pada elemen HTML5 Canvas berdasarkan posisi scroll layar.
2. **Buttery-Smooth Interpolation**: Menggunakan Framer Motion `useScroll` dan `useSpring` (dengan konfigurasi `stiffness: 100` dan `damping: 30`) untuk transisi frame yang sangat mulus tanpa patah-patah (*jitter-free*).
3. **Aspect-Ratio Contain Logic**: Canvas secara dinamis mendeteksi ukuran layar (*resize listener*) dan menyesuaikan rasio gambar dengan logika "contain" sehingga visual gelas kopi tetap proporsional dan terpusat di semua ukuran layar (Desktop, Tablet, dan Mobile).
4. **Preloader Screen**: Sistem loading minimalis yang mengunduh semua frame gambar terlebih dahulu ke dalam cache memori browser sebelum menampilkan halaman, lengkap dengan persentase progress loading bar. Menjamin pengalaman scroll instan tanpa *flicker* (kedipan layar).
5. **Scrollytelling Beats (Text Overlay)**: Teks narasi melayang di tengah layar yang berganti sesuai milestone scroll (fading in & out dengan pergeseran vertikal halus $y: 20\text{px} \rightarrow 0 \rightarrow -20\text{px}$):
   - **0% – 20% (Beat A)**: `PURE PERFECTION` – Keseimbangan matcha premium dan espresso bold.
   - **25% – 45% (Beat B)**: `CRYSTALLINE PRECISION` – Bongkahan es batu premium yang melayang di udara.
   - **50% – 70% (Beat C)**: `FLUID DYNAMICS` – Aliran espresso crema menyatu dengan krim matcha.
   - **75% – 95% (Beat D)**: `TASTE THE CRAFT` – Call to Action (CTA) pemesanan interaktif.
6. **Premium Custom Scrollbar & Footer**: Scrollbar gelap minimalis yang tipis dan footer bernuansa gelap yang elegan lengkap dengan formulir newsletter subscription serta tautan sosial media.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [Next.js 14 / Next.js 16](https://nextjs.org/) (App Router & React Client Components)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Image Processing**: [Sharp](https://sharp.pixelplumbing.com/) (Dipakai untuk memproses dan mengompresi sekuens gambar mentah dari JPEG ke WebP)

---

## 🚀 How to Run (Cara Menjalankan)

Ikuti langkah-langkah berikut untuk menjalankan project ini di komputer lokal Anda:

### 1. Prasyarat (Prerequisites)
Pastikan Anda sudah menginstal **Node.js** (rekomendasi versi terbaru/LTS) dan **npm** di komputer Anda.

### 2. Instalasi Dependensi
Buka terminal di direktori project, lalu jalankan perintah berikut:
```bash
npm install
```

### 3. Konversi Gambar (Opsional)
Jika Anda ingin memproses ulang atau memperbarui file sekuens gambar dari folder asal `frameCoffeMatcha` (232 frame JPEG) menjadi 120 frame WebP terkompresi di folder `public/sequence/`, jalankan skrip utilitas Node yang telah disediakan:
```bash
node scripts/convert-frames.js
```
*(Catatan: 120 WebP terkompresi bawaan saat ini sudah tersimpan dan di-push ke repositori, jadi Anda bisa langsung melewati langkah ini.)*

### 4. Jalankan Server Pengembangan (Development Server)
Jalankan dev server dengan perintah berikut:
```bash
npm run dev
```
Buka browser Anda dan akses halaman di **[http://localhost:3000](http://localhost:3000)**.

### 5. Build Produksi (Production Build)
Untuk membangun aplikasi untuk rilis production (menguji optimasi kecepatan maksimal), jalankan:
```bash
npm run build
npm run start
```

---

## 📂 Project Structure (Struktur Folder)

Berikut adalah file-file penting yang membentuk logika utama dari project ini:
- **`scripts/convert-frames.js`**: Skrip pemotong (downsampling) dari 232 frame JPEG mentah menjadi 120 frame WebP dengan kompresi kualitas optimal agar meminimalkan waktu unduh gambar.
- **`src/components/CoffeeSequence.tsx`**: Komponen client-side utama yang menampung rendering canvas HTML5, pemantauan scroll Framer Motion, logika resizing performa tinggi, dan animasi teks narasi.
- **`src/app/page.tsx`**: Halaman utama (Server Component) yang membungkus header, elemen SEO meta tags, Canvas Coffee Sequence, dan Footer halaman.
- **`src/app/globals.css`**: Pengaturan tema global warna hitam pekat `#050505`, font Google Inter, dan styling scrollbar kustom.
