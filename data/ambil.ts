import { supabasePublic, supabaseAdmin } from "@/lib/supabase";

// ambil daftar ruang aktif
export async function ambilRuangAktif(jenis?: string) {
  let query = supabasePublic.from("ruang").select("*").eq("aktif", true);
  if (jenis && ["lab", "kelas", "aula"].includes(jenis)) {
    query = query.eq("jenis", jenis);
  }

  const { data, error } = await query.order("nama", { ascending: true });
  if (error) throw new Error("Gagal memuat daftar ruang: " + error.message);
  return data;
}

// ambil detail 1 ruang berdasarkan id
export async function ambilDetailRuang(id: string) {
  const { data, error } = await supabasePublic
    .from("ruang")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error("Gagal memuat detail ruang: " + error.message);
  return data;
}

// ambil jadwal yang sudah disetujui
export async function ambilJadwalPublik(ruangId?: string) {
  let query = supabasePublic
    .from("peminjaman")
    .select(
      "id, ruang_id, tanggal, mulai, selesai, keperluan, ruang(nama, lokasi)",
    )
    .eq("status", "disetujui");

  if (ruangId) {
    query = query.eq("ruang_id", ruangId);
  }

  const { data, error } = await query.order("tanggal", { ascending: true });
  if (error) throw new Error("Gagal memuat jadwal publik: " + error.message);
  return data;
}

// cek status peminjaman
export async function cekStatusPeminjaman(id: string, peminjaman: string) {
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("*,  ruang(nama, lokasi)")
    .eq("id", id)
    .ilike("peminjaman", peminjaman.trim())
    .maybeSingle();

  if (error) throw new Error("Gagal memeriksa status: " + error.message);
  return data;
}

export async function ambilSemuaPermohonan(status?: string) {
  let query = supabaseAdmin
    .from("peminjaman")
    .select("*, ruang(nama, kapasitas)")
    .order("created_at", { ascending: false });

  if (status && ["menunggu", "disetujui", "ditolak"].includes(status)) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;
  if (error) throw new Error("Gagal memuat data admin: " + error.message);
  return data;
}
