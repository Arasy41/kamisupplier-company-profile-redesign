# KAMISUPPLIER — Website Company Profile B2B

Redesign website company profile B2B untuk **KAMISUPPLIER** berdasarkan `PRD-KAMISUPPLIER-Redesign.md` dan konten referensi `https://kamisupplier.com/`.

## Stack Teknologi

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + Google Fonts (`Plus Jakarta Sans` & `Inter`)
- **Ikon:** `lucide-react`

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Build Production

```bash
npm run build
npm run start
```

## Struktur Halaman

- `/` — Beranda (positioning, ringkasan kapabilitas, profil singkat, 3 pilar layanan, preview kategori produk, alur konsultasi, catatan pelanggan, CTA)
- `/tentang-kami` — Profil netral, fokus usaha, placeholder foto operasional resmi, dan prinsip kerja draft
- `/layanan` — Detail 3 layanan utama, layanan pendukung, dan alur konsultasi
- `/produk` — Katalog informatif 4 kategori dengan filter, pencarian, dan CTA inquiry per item
- `/klien` — Pendekatan layanan B2B, kutipan testimoni referensi verbatim, dan daftar pelanggan transportasi
- `/kontak` — Kanal kontak resmi (`tel:`, WhatsApp, `mailto:`), tautan Google Maps, serta formulir inquiry tervalidasi (`/api/contact`)

Lihat [CONTENT-AND-VERIFICATION.md](docs/CONTENT-AND-VERIFICATION.md) untuk daftar item yang perlu dikonfirmasi pemilik sebelum rilis dan konfigurasi `CONTACT_WEBHOOK_URL`.
