import { supabasePublic, supabaseAdmin } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import DaftarPermohonan from "@/components/DaftarPermohonan";
import { logoutAdmin } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";
import Link from "next/link";

export const instant = false;

export default async function AdminPanel() {
  await requireAdmin();

  const { data: permohonanList, error } = await supabaseAdmin
    .from("peminjaman")
    .select("*, ruang(nama)")
    .order("dibuat", { ascending: false });

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-5 text-red-700">
        Gagal mengambil data permohonan: {error.message}
      </div>
    );
  }

  async function updateStatus(formData: FormData) {
    "use server";

    await requireAdmin();

    const id = formData.get("id");
    const status = formData.get("status");
    const alasan_tolak = formData.get("alasan_tolak");

    if (!id || !["disetujui", "ditolak"].includes(String(status))) {
      throw new Error("Data permohonan tidak valid.");
    }

    const alasan = typeof alasan_tolak === "string" ? alasan_tolak.trim() : "";

    if (status === "ditolak" && alasan.length < 5) {
      throw new Error("Penolakan wajib disertai alasan minimal 5 karakter.");
    }

    const { error } = await supabaseAdmin
      .from("peminjaman")
      .update({
        status: String(status),
        alasan_tolak: status === "ditolak" ? alasan : null,
      })
      .eq("id", id)
      .eq("status", "menunggu");

    if (error) {
      if (error.code === "23P01") {
        throw new Error(
          "Gagal menyetujui: Jadwal ini bentrok dengan peminjaman lain yang sudah disetujui!",
        );
      }
      throw new Error("Gagal memperbarui status: " + error.message);
    }

    revalidatePath("/admin");
    revalidatePath("/jadwal");
    revalidatePath("/cek");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">
          Panel Admin PinjamLab
        </h1>

        <form action={logoutAdmin}>
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Keluar
          </button>
        </form>
      </div>

      <DaftarPermohonan
        data={permohonanList ?? []}
        updateStatus={updateStatus}
      />
    </div>
  );
}
