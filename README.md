# PinjamLab - Sistem Peminjaman Ruang & Laboratorium Sekolah

## 1. Alamat Aplikasi & Vercel

- **URL Deployment:** [https://pinjamlab-rei.vercel.app/](https://pinjamlab-rei.vercel.app/)
- **Repositori GitHub:** [https://github.com/reirpl1/PinjamLab](https://github.com/reirpl1/PinjamLab)

## 2. Cara Menjalankan Proyek di Laptop

Ikuti langkah-langkah berikut untuk menjalankan proyek secara lokal:

1. Salin file `.env.example` menjadi `.env` dan isi variabel lingkungannya (_environment variables_):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_SECRET_KEY=AdminPinjamLab357`
2. Jalankan instalasi dependensi:
   ```bash
   npm install
   Jalankan aplikasi secara lokal melalui:
   npm run dev
   ```

## 3. Daftar Halaman dan Fungsinya

- / (Beranda): Menyambut pengunjung dan menampilkan informasi ringkas sistem peminjaman fasilitas sekolah
- /ruang: Menampilkan daftar ruangan sekolah aktif beserta kapasitas dan lokasinya
- /ruang[id]: Menampilkan detail ruangan tertentu beserta riwayat jadwalnya
- /pinjam: Formulir pengajuan peminjaman mandiri dengan validasi ketat dan fitur pelindung data agar data tidak hilang saat terjadi galat
- /cek: Halaman pelacakan mandiri status pengajuan menggunakan kombinasi Nomor ID dan Nama peminjam secara bersamaan
- /jadwal: Jadwal yang menampilkan seluruh agenda peminjaman ruangan yang statusnya sudah disetujui
- /login & /admin: Panel khusus pengelola untuk menyetujui, menolak (wajib menyertakan alasan), serta mengelola data ruangan

## 4. Aturan Bisnis dan Lapisan Penerapannya

- Validasi Input: Nama peminjam 3–40 karakter, keperluan 5–120 karakter (diperiksa di server dan basis data).

- Ketentuan Waktu: Peminjaman hanya tersedia Senin–Jumat pukul 07:00–17:00, durasi maksimal 3 jam, maksimal 60 hari ke depan, dan bukan tanggal lampau.

- Kapasitas & Pencegahan Bentrok: Jumlah orang tidak melebihi kapasitas ruangan. Pencegahan bentrok jadwal (double-booking) diperiksa melalui kueri rentang waktu di server action, serta dikunci mutlak di tingkat basis data PostgreSQL menggunakan Exclusion Constraint (btree_gist).

## 5. Keamanan: Kunci yang dipakai dan penutupan RLS

- Penggunaan Kunci: Kunci publik (NEXT_PUBLIC_SUPABASE_ANON_KEY) dibatasi hanya untuk operasi baca tertentu. Kunci rahasia (SUPABASE_SERVICE_ROLE_KEY) hanya digunakan di sisi server untuk operasi data privat dan validasi admin.

- Row Level Security (RLS): Diaktifkan pada semua tabel basis data untuk melindungi akses langsung tabel privat dari kunci publik.

- Proteksi Rute: Rute /admin dilindungi oleh Middleware dan manajemen sesi cookies sehingga tidak dapat diakses tanpa login.

## 6. Satu masalah yang ditemui (Gejala, Penyebab, dan Perbaikan)

- Gejala: Formulir pengajuan mandiri sering mereset isian menjadi kosong secara otomatis ketika terjadi kesalahan validasi di sisi server.

- Penyebab: Siklus Server Action memuat ulang halaman tanpa mempertahankan nilai state masukan pengguna sebelumnya.

- Perbaikan: Menerapkan pengiriman ulang parameter masukan melalui URL searchParams dan menggunakan atribut defaultValue pada elemen formulir agar data ketikan pengguna tetap aman dan tidak hilang saat terjadi galat.

## 7. Bagian yang belum selesai

- Seluruh fitur utama pada spesifikasi telah diterapkan: sisa persiapan akhir meliputi verifikasi jumlah commit GitHub yang bermakna, pengecekan data contoh di Supabase.
