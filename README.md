# Iron Pulse - Dumbbell Training Companion 🏋️‍♂️🔥

**Iron Pulse** adalah aplikasi asisten latihan kebugaran mandiri di rumah (*Home Workout Companion*) yang dirancang khusus untuk mengoptimalkan latihan menggunakan **sepasang dumbbell tetap seberat 15 kg** dengan pendekatan latihan ala atlet profesional.

Aplikasi ini dibangun menggunakan **React (Vite)** dan **Tailwind CSS v4** sebagai **Progressive Web App (PWA)** sehingga dapat langsung diinstal di HP (Android/iOS) maupun Laptop dan dijalankan secara offline.

---

## ✨ Fitur Utama

*   **📅 Program Latihan PPL (Push, Pull, Legs):** Pembagian sesi latihan terstruktur untuk melatih seluruh kelompok otot tubuh secara bergantian demi stimulasi optimal dan pemulihan maksimal.
*   **💡 Metode Intensifikasi Pro (Fixed Weight):** Edukasi penerapan teknik *Time Under Tension* (tempo lambat 3-4 detik), gerakan satu sisi (*unilateral* seperti *Bulgarian Split Squats*), dan kontraksi penuh untuk mensiasati beban tetap 15 kg.
*   **⏱️ Rest Timer & Audio Cues:** Panel hitung mundur istirahat melingkar (SVG ring) terintegrasi dengan generator sinyal suara (*beep*) mandiri menggunakan **Web Audio API** saat waktu istirahat habis.
*   **📚 Katalog Gerakan Detail:** Pustaka gerakan komprehensif berisi instruksi langkah demi langkah, kesalahan umum yang harus dihindari, dan tips modifikasi beban 15 kg.
*   **📈 Pencatat Riwayat & Kalender Streak:** Kalender pencatat konsistensi latihan bulanan secara dinamis dan tabel log pencatat total volume beban terangkat yang disimpan secara aman di `localStorage` browser.

---

## 🛠️ Tech Stack

*   **Frontend Library:** React.js (modular components)
*   **Build Tool & Bundler:** Vite (fast hot-rebuilds)
*   **Styling:** Tailwind CSS v4 (utility-first layout)
*   **Icons:** Lucide React
*   **PWA Integrator:** `vite-plugin-pwa` (service workers & webmanifest)
*   **Audio Engine:** Web Audio API (native synth beep)

---

## 🚀 Cara Menjalankan Secara Lokal

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di laptop Anda.

1.  **Clone / Download Repository:**
    ```bash
    git clone https://github.com/USERNAME/REPOSITORY.git
    cd REPOSITORY
    ```

2.  **Instal Dependensi:**
    ```bash
    npm install
    ```

3.  **Jalankan Server Development:**
    ```bash
    npm run dev
    ```
    Buka `http://localhost:5173` di browser Anda.

4.  **Kompilasi Versi Produksi & PWA:**
    ```bash
    npm run build
    ```
    Aset kompilasi mandiri akan dibuat di dalam folder `dist/`.

---

## 📱 Cara Menginstal di HP (PWA)

Setelah aplikasi di-deploy menggunakan penyedia hosting seperti **Vercel** atau **Netlify**:

1.  Buka link HTTPS website Anda di browser HP.
2.  **Android (Google Chrome):** Klik ikon **titik tiga** di pojok kanan atas > Pilih **"Instal aplikasi"** atau **"Tambahkan ke Layar Utama"**.
3.  **iPhone (Safari):** Tekan tombol **Share** (kotak panah ke atas) > Pilih **"Tambahkan ke Layar Utama"** (*Add to Home Screen*).
4.  Aplikasi **Iron Pulse** dengan ikon kustom dumbbell akan langsung terpasang di menu utama HP Anda.
