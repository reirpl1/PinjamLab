
-- 1. PERSIAPAN EKSTENSI (Untuk menjaga jadwal tidak bentrok di tingkat database)
CREATE EXTENSION IF NOT EXISTS btree_gist;


-- 2. PEMBUATAN TABEL RUANG
CREATE TABLE ruang (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nama TEXT NOT NULL UNIQUE CHECK (char_length(nama) BETWEEN 3 AND 40),
    jenis TEXT NOT NULL CHECK (jenis IN ('lab', 'kelas', 'aula')),
    kapasitas INT NOT NULL CHECK (kapasitas > 0),
    lokasi TEXT NOT NULL,
    aktif BOOLEAN NOT NULL DEFAULT true
);


-- 3. PEMBUATAN TABEL PEMINJAMAN
CREATE TABLE peminjaman (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ruang_id BIGINT NOT NULL REFERENCES ruang(id) ON DELETE RESTRICT,
    peminjam TEXT NOT NULL CHECK (char_length(peminjam) BETWEEN 3 AND 40),
    keperluan TEXT NOT NULL CHECK (char_length(keperluan) BETWEEN 5 AND 120),
    tanggal DATE NOT NULL,
    mulai TIME NOT NULL,
    selesai TIME NOT NULL,
    jumlah_orang INT NOT NULL CHECK (jumlah_orang > 0),
    status TEXT NOT NULL DEFAULT 'menunggu' CHECK (status IN ('menunggu', 'disetujui', 'ditolak')),
    alasan_tolak TEXT,
    dibuat TIMESTAMPTZ NOT NULL DEFAULT now(),

    -- Aturan dasar waktu: selesai setelah mulai, jam 07:00-17:00, durasi maks 3 jam
    CONSTRAINT cek_jam_operasional CHECK (mulai >= '07:00:00' AND selesai <= '17:00:00'),
    CONSTRAINT cek_urutan_jam CHECK (selesai > mulai),
    CONSTRAINT cek_durasi_maksimal CHECK (selesai - mulai <= INTERVAL '3 hours'),

    -- Aturan database dua lapis:
    -- Basis data menolak sendiri jadwal berstatus 'disetujui' yang bertumpuk pada ruang dan tanggal yang sama
    -- (Menggunakan '[)' sehingga jam menempel seperti selesai 11:00 dan mulai 11:00 tetap diperbolehkan)
    CONSTRAINT cegah_bentrok_disetujui EXCLUDE USING gist (
        ruang_id WITH =,
        tanggal WITH =,
        tsrange((tanggal + mulai)::timestamp, (tanggal + selesai)::timestamp, '[)') WITH &&
    ) WHERE (status = 'disetujui')
);


-- 4. PENGATURAN KEAMANAN: ROW LEVEL SECURITY (RLS)
ALTER TABLE ruang ENABLE ROW LEVEL SECURITY;
ALTER TABLE peminjaman ENABLE ROW LEVEL SECURITY;

-- Tabel ruang: Kunci publik (anon) hanya bisa membaca (SELECT)
CREATE POLICY "Publik bisa melihat data ruang"
ON ruang FOR SELECT
TO anon, authenticated
USING (true);

-- Tabel peminjaman: Kunci publik tidak diberikan policy sama sekali (tidak bisa baca/tulis)
-- Semua operasi peminjaman dilakukan melalui Server Action menggunakan SUPABASE_SECRET_KEY (service_role)


-- 5. DATA CONTOH (MINIMAL 6 RUANG & 8 PEMINJAMAN FIKTIF)
INSERT INTO ruang (nama, jenis, kapasitas, lokasi, aktif) VALUES
('Lab Komputer 1', 'lab', 35, 'Kampus 3 Lantai 4', true),
('Lab Jaringan', 'lab', 30, 'Kampus 3 Lantai 3', true),
('Ruang Teori 1', 'kelas', 40, 'Kampus 2 Lantai 1', true),
('Ruang Teori 2', 'kelas', 40, 'Kampus 1 Lantai 1', true),
('Aula Utama Sekolah', 'aula', 200, 'Kampus 3 Lantai 2', true),
('Lab Multimedia Lama', 'lab', 25, 'Kampus 3 Lantai 2', false); -- Minimal 1 nonaktif

INSERT INTO peminjaman (ruang_id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak) VALUES
-- 1. Disetujui pada Lab Komputer 1 (2026-11-25)
(1, 'Budi Santoso', 'Praktikum Pemrograman Web Kelas XI RPL', '2026-11-25', '08:00', '10:00', 30, 'disetujui', NULL),
-- 2. Disetujui menempel jamnya pada ruang & hari yang sama (10:00 - 12:00) -> Valid
(1, 'Siti Aminah', 'Ujian Kompetensi Basis Data', '2026-11-25', '10:00', '12:00', 28, 'disetujui', NULL),
-- 3. Menunggu pada ruang & hari yang sama, jam bertumpuk dengan data no. 1 (Boleh sama-sama menunggu)
(1, 'Ahmad Fauzi', 'Pelatihan Desain Grafis OSIS', '2026-11-25', '09:00', '11:00', 15, 'menunggu', NULL),
-- 4. Ditolak dengan alasan minimal 5 huruf
(1, 'Rina Kartika', 'Rapat Ekstrakurikuler Jurnalistik', '2026-11-25', '08:30', '10:30', 20, 'ditolak', 'Jadwal bentrok dengan praktikum kelas XI RPL'),
-- 5. Disetujui di Aula Utama
(5, 'Dewi Lestari', 'Seminar Kewirausahaan Siswa', '2026-11-26', '08:00', '11:00', 150, 'disetujui', NULL),
-- 6. Menunggu di Lab Jaringan
(2, 'Eko Prasetyo', 'Simulasi Konfigurasi Mikrotik', '2026-11-27', '13:00', '15:30', 25, 'menunggu', NULL),
-- 7. Disetujui di Ruang Teori X-1
(3, 'Nadia Putri', 'Rapat Koordinasi Panitia Lomba', '2026-11-27', '14:00', '16:00', 32, 'disetujui', NULL),
-- 8. Ditolak di Aula Utama
(5, 'Fajar Nugroho', 'Latihan Band Pentas Seni', '2026-11-26', '09:00', '12:00', 15, 'ditolak', 'Aula sedang dipakai untuk seminar kewirausahaan');