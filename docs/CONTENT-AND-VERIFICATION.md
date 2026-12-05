# Dokumentasi Konten, Asumsi & Daftar Verifikasi Pemilik — KAMISUPPLIER

Dokumen ini mencatat item yang perlu dikonfirmasi oleh pemilik bisnis sebelum website dipublikasikan ke domain produksi `https://kamisupplier.com/`.

## 1. TODO Verifikasi Data Perusahaan & Legalitas

- [ ] **Nama Badan Hukum Resmi:** Situs lama / pihak ketiga menyebut `PT Anugrah Citra Utama Sejahtra` / `PT Anugrah Citra Utama Sejahtera` serta `PT. ACUS` / `ANUGRAH TRANS UTAMA`. Saat ini sengaja tidak diklaim sebagai fakta resmi di UI utama sampai dokumen legal dikonfirmasi.
- [ ] **Tahun Pendirian:** LinkedIn mencantumkan `2017`, sedangkan situs lama memiliki copyright `© 2022`. Tidak ditampilkan di UI sebelum dikonfirmasi.
- [ ] **Visi & Misi Resmi:** Belum tersedia di situs referensi; bagian di `/tentang-kami` diberi label jelas sebagai *Prinsip Kerja Layanan (Draft untuk Validasi Pemilik)*.
- [ ] **Batasan "Pabrikasi":** Konfirmasi apakah KAMISUPPLIER melakukan proses fabrikasi/produksi sendiri atau memasok material dan kebutuhan pabrikasi.
- [ ] **Layanan Pendukung:** Konfirmasi status aktif layanan `Rental Kendaraan`, `Jasa Percetakan & Advertising`, serta `Pemasangan CCTV & Cabling Jaringan` yang tampil di `/layanan`.
- [ ] **Armada & Cakupan Logistik:** Konfirmasi apakah transportasi darat/laut/udara (termasuk armada Box, Bak, Losbak, Trailer, Dump) dioperasikan sendiri atau melalui mitra.
- [x] **Konsistensi Nomor Telepon:** Situs lama menampilkan `081314307495` (Call Center), `085287089966` (WhatsApp), dan `0817 4827 781` (pada banner slide 2). Atas arahan pemilik, nomor Call Center/Telepon telah diperbarui menjadi `0852 8540 3036` dan WhatsApp tetap `0852 8708 9966`.
- [ ] **Hari Operasional:** Situs lama menyebut `"Dari 8 pagi sampai 5 sore WIB"` tanpa mencantumkan hari kerja (`Senin–Jumat` atau `Senin–Sabtu`). Konfirmasi hari kerja resmi.
- [ ] **Alamat Lengkap & Ejaan:** Konfirmasi ejaan administratif `Jl. Raya Gunungputri Selatan No. 28, Gunungputri 16961, Kab. Bogor`.
- [ ] **Izin Publikasi Klien & Testimoni:** Halaman `/klien` menampilkan 4 kutipan testimoni verbatim dan 13 nama pelanggan transportasi dari situs referensi. Pastikan persetujuan tertulis pemilik/klien sebelum go-live.
- [ ] **Aset Foto Resmi:** Siapkan foto asli kantor, gudang, atau aktivitas operasional untuk mengganti placeholder berlabel di `/tentang-kami`.

## 2. Integrasi Pengiriman Form Kontak (`/api/contact`)

Form di `/kontak` memvalidasi input pada client dan server (`src/app/api/contact/route.ts`).
Agar form benar-benar mengirim notifikasi ke tim Anda:

1. Siapkan endpoint penerima (misalnya webhook Formspree, Make/n8n, atau API email internal).
2. Salin `.env.example` menjadi `.env.local` lalu isi `CONTACT_WEBHOOK_URL=https://...`.
3. Selama `CONTACT_WEBHOOK_URL` belum diisi, server secara jujur mengembalikan HTTP `503` (`DELIVERY_NOT_CONFIGURED`) dan UI otomatis menampilkan tombol **Kirim Detail Ini via WhatsApp** serta **Buka di Aplikasi Email** yang sudah terisi otomatis dengan pesan pengguna.
