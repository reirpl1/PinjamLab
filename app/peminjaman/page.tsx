import { supabasePublic } from "@/lib/supabase";
import Link from "next/link";

export const instant = false;

export default async function JadwalPublikPage() {
  // Ambil hanya peminjaman yang berstatus 'disetujui'
  // Perhatikan: Kolom 'peminjam' TIDAK kita select agar data pribadi aman!
  const { data: jadwalList, error } = await supabasePublic
    .from("peminjaman")
    .select(
      `
      id,
      tanggal,
      mulai,
      selesai,
      keperluan,
      ruang (
        nama,
        lokasi,
        jenis
      )
    `,
    )
    .eq("status", "disetujui")
    .order("tanggal", { ascending: true });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Jadwal Publik Peminjaman Ruangan
          </h1>
          <p className="text-sm text-slate-500">
            Daftar seluruh kegiatan dan peminjaman ruangan yang telah disetujui.
          </p>
        </div>
        <Link
          href="/pinjam"
          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          + Ajukan Peminjaman
        </Link>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Gagal memuat jadwal publik.
        </div>
      )}

      {jadwalList && jadwalList.length > 0 ? (
        <div className="space-y-4">
          {jadwalList.map((item: any) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <span className="inline-block rounded-md bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-800 mb-1">
                    Disetujui
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.ruang?.nama ?? "Ruangan"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    📍 {item.ruang?.lokasi}
                  </p>
                </div>

                <div className="text-right sm:text-right">
                  <p className="text-xs font-semibold text-slate-700">
                    📅 {item.tanggal}
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    ⏰ {item.mulai} - {item.selesai} WIB
                  </p>
                </div>
              </div>

              <div className="mt-3 border-t border-slate-100 pt-3">
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-700">
                    Keperluan:
                  </span>{" "}
                  {item.keperluan}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-xs text-slate-500">
          Belum ada jadwal peminjaman ruangan yang disetujui saat ini.
        </div>
      )}
    </div>
  );
}
