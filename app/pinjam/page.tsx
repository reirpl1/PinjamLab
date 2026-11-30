import { supabasePublic, supabaseAdmin } from "@/lib/supabase";
import { redirect } from "next/navigation";
import Link from "next/link";

export const instant = false;

export default async function FormPinjam({
  searchParams,
}: {
  searchParams: Promise<{
    ruang_id?: string;
    error?: string;
    successId?: string;
    peminjam?: string;
    keperluan?: string;
    tanggal?: string;
    mulai?: string;
    selesai?: string;
    jumlah_orang?: string;
  }>;
}) {
  const resolvedParams = await searchParams;
  const selectedRuangId = resolvedParams?.ruang_id || "";
  const errorMessage = resolvedParams?.error;
  const successId = resolvedParams?.successId;

  // Ambil kembali nilai input sebelumnya agar tidak hilang saat terjadi error
  const prevPeminjam = resolvedParams?.peminjam || "";
  const prevKeperluan = resolvedParams?.keperluan || "";
  const prevTanggal = resolvedParams?.tanggal || "";
  const prevMulai = resolvedParams?.mulai || "";
  const prevSelesai = resolvedParams?.selesai || "";
  const prevJumlahOrang = resolvedParams?.jumlah_orang || "";

  const { data: ruangList, error: errorRuang } = await supabasePublic
    .from("ruang")
    .select("id, nama, kapasitas, aktif")
    .eq("aktif", true);

  async function handleAction(formData: FormData) {
    "use server";

    const ruang_id = formData.get("ruang_id") as string;
    const peminjam = (formData.get("peminjam") as string)?.trim();
    const keperluan = (formData.get("keperluan") as string)?.trim();
    const tanggal = formData.get("tanggal") as string;
    const mulai = formData.get("mulai") as string;
    const selesai = formData.get("selesai") as string;
    const jumlah_orang = Number(formData.get("jumlah_orang"));

    // Fungsi pembantu untuk membungkus query parameter saat error
    const getQueryString = (err: string) => {
      return `?ruang_id=${encodeURIComponent(ruang_id)}&error=${encodeURIComponent(err)}&peminjam=${encodeURIComponent(peminjam)}&keperluan=${encodeURIComponent(keperluan)}&tanggal=${encodeURIComponent(tanggal)}&mulai=${encodeURIComponent(mulai)}&selesai=${encodeURIComponent(selesai)}&jumlah_orang=${encodeURIComponent(jumlah_orang)}`;
    };

    // 1. Validasi Panjang Teks
    if (!peminjam || peminjam.length < 3 || peminjam.length > 40) {
      redirect(
        `/pinjam${getQueryString("Nama peminjam wajib 3–40 karakter.")}`,
      );
    }
    if (!keperluan || keperluan.length < 5 || keperluan.length > 120) {
      redirect(`/pinjam${getQueryString("Keperluan wajib 5–120 karakter.")}`);
    }

    // 2. Validasi Tanggal (Bukan lampau, maks 60 hari, bukan Sabtu/Minggu)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(tanggal + "T00:00:00");
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + 60);

    if (targetDate < today) {
      redirect(
        `/pinjam${getQueryString("Tanggal peminjaman tidak boleh tanggal lampau.")}`,
      );
    }
    if (targetDate > maxDate) {
      redirect(
        `/pinjam${getQueryString("Peminjaman maksimal dilakukan 60 hari ke depan.")}`,
      );
    }
    const dayOfWeek = targetDate.getDay(); // 0 = Minggu, 6 = Sabtu
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      redirect(
        `/pinjam${getQueryString("Peminjaman tidak tersedia pada hari Sabtu dan Minggu.")}`,
      );
    }

    // 3. Validasi Jam (07:00-17:00, selesai > mulai, durasi maks 3 jam)
    if (mulai < "07:00" || selesai > "17:00") {
      redirect(
        `/pinjam${getQueryString("Jam operasional peminjaman adalah pukul 07:00 - 17:00.")}`,
      );
    }
    if (selesai <= mulai) {
      redirect(
        `/pinjam${getQueryString("Jam selesai harus lebih akhir dari jam mulai.")}`,
      );
    }

    const [jamMulai, menitMulai] = mulai.split(":").map(Number);
    const [jamSelesai, menitSelesai] = selesai.split(":").map(Number);
    const durasiMenit =
      jamSelesai * 60 + menitSelesai - (jamMulai * 60 + menitMulai);
    if (durasiMenit > 180) {
      redirect(
        `/pinjam${getQueryString("Durasi peminjaman maksimal adalah 3 jam.")}`,
      );
    }

    // 4. Validasi Ruang Aktif & Kapasitas
    const { data: ruangData } = await supabaseAdmin
      .from("ruang")
      .select("kapasitas, aktif")
      .eq("id", ruang_id)
      .single();

    if (!ruangData || !ruangData.aktif) {
      redirect(
        `/pinjam${getQueryString("Ruangan tidak ditemukan atau sedang nonaktif.")}`,
      );
    }
    if (jumlah_orang < 1 || jumlah_orang > ruangData.kapasitas) {
      redirect(
        `/pinjam${getQueryString(`Jumlah orang melebihi kapasitas ruangan (Maksimal ${ruangData.kapasitas} orang).`)}`,
      );
    }

    // 5. Cek bentrok dengan jadwal yang SUDAH DISETUJUI
    const { data: bentrokList } = await supabaseAdmin
      .from("peminjaman")
      .select("id")
      .eq("ruang_id", ruang_id)
      .eq("tanggal", tanggal)
      .eq("status", "disetujui")
      .lt("mulai", selesai)
      .gt("selesai", mulai);

    if (bentrokList && bentrokList.length > 0) {
      redirect(
        `/pinjam${getQueryString("Jadwal bertumpuk dengan peminjaman lain yang sudah disetujui di jam tersebut.")}`,
      );
    }

    // 6. Simpan ke database (Status 'menunggu')
    const { data: insertedData, error } = await supabaseAdmin
      .from("peminjaman")
      .insert([
        {
          ruang_id,
          peminjam,
          keperluan,
          tanggal,
          mulai,
          selesai,
          jumlah_orang,
          status: "menunggu",
        },
      ])
      .select("id")
      .single();

    if (error || !insertedData) {
      redirect(
        `/pinjam${getQueryString("Gagal mengajukan peminjaman: " + (error?.message || "Error"))}`,
      );
    }

    // Berhasil: Redirect kembali ke halaman /pinjam dengan membawa parameter successId
    redirect(`/pinjam?successId=${insertedData.id}`);
  }

  return (
    <div className="mx-auto max-w-xl p-6">
      <h1 className="mb-2 text-2xl font-bold text-slate-900">
        Formulir Pengajuan Peminjaman Ruang
      </h1>
      <p className="mb-6 text-sm text-slate-500">
        Hari kerja (Senin–Jumat), jam 07:00–17:00, durasi maksimal 3 jam.
      </p>

      {/* Kotak Pesan Sukses */}
      {successId && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800 shadow-sm">
          ✅ <strong>Pengajuan Berhasil!</strong> Pengajuan berhasil! ID
          Peminjaman kamu:{" "}
          <span className="font-bold underline">{successId}</span>. Simpan ID
          ini untuk mengecek status di{" "}
          <Link
            href={`/cek?id=${successId}&nama=${encodeURIComponent(prevPeminjam)}`}
            className="text-blue-600 underline font-semibold"
          >
            Halaman Cek Status
          </Link>
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 shadow-sm">
          ⚠️ {decodeURIComponent(errorMessage)}
        </div>
      )}

      {errorRuang ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Gagal memuat daftar ruangan.
        </div>
      ) : (
        <form action={handleAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Pilih Ruangan
            </label>
            <select
              name="ruang_id"
              required
              defaultValue={selectedRuangId}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            >
              <option value="" disabled>
                -- Pilih Ruangan --
              </option>
              {ruangList?.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nama} (Kapasitas: {r.kapasitas} orang)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Nama Peminjam (3–40 karakter)
            </label>
            <input
              type="text"
              name="peminjam"
              required
              minLength={3}
              maxLength={40}
              defaultValue={prevPeminjam}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Keperluan (5–120 karakter)
            </label>
            <textarea
              name="keperluan"
              required
              minLength={5}
              maxLength={120}
              rows={3}
              defaultValue={prevKeperluan}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Tanggal Peminjaman
            </label>
            <input
              type="date"
              name="tanggal"
              required
              defaultValue={prevTanggal}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Jam Mulai
              </label>
              <input
                type="time"
                name="mulai"
                required
                defaultValue={prevMulai}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Jam Selesai
              </label>
              <input
                type="time"
                name="selesai"
                required
                defaultValue={prevSelesai}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Jumlah Orang
            </label>
            <input
              type="number"
              name="jumlah_orang"
              min={1}
              required
              defaultValue={prevJumlahOrang}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            Ajukan Peminjaman
          </button>
        </form>
      )}
    </div>
  );
}
