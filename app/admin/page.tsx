import { supabasePublic, supabaseAdmin } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { logoutAdmin } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import DaftarPermohonan from "@/components/DaftarPermohonan";

export const instant = false;

export default async function AdminPanel({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireAdmin();

  const resolvedParams = await searchParams;
  const errorMessage = resolvedParams?.error;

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
      redirect(
        `/admin?error=${encodeURIComponent("Data permohonan tidak valid.")}`,
      );
    }

    const alasan = typeof alasan_tolak === "string" ? alasan_tolak.trim() : "";

    if (status === "ditolak" && alasan.length < 5) {
      redirect(
        `/admin?error=${encodeURIComponent(
          "Penolakan wajib disertai alasan minimal 5 karakter.",
        )}`,
      );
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
        redirect(
          `/admin?error=${encodeURIComponent(
            "Gagal menyetujui: Jadwal ini bentrok dengan peminjaman lain yang sudah disetujui!",
          )}`,
        );
      }
      redirect(
        `/admin?error=${encodeURIComponent("Terjadi kesalahan: " + error.message)}`,
      );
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

      {errorMessage && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 shadow-sm">
          ⚠️ {decodeURIComponent(errorMessage)}
        </div>
      )}

      <DaftarPermohonan
        data={permohonanList ?? []}
        updateStatus={updateStatus}
      />
    </div>
  );
}
