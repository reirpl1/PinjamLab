import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { buatTokenAdmin } from "@/lib/admin-session";
import TombolMasuk from "./tombol-masuk";

// Komponen terpisah untuk menangani searchParams di dalam Suspense
async function LoginFormContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const resolvedParams = await searchParams;
  const hasError = resolvedParams?.error === "1";

  async function handleLogin(formData: FormData) {
    "use server";

    const password = formData.get("password");

    if (typeof password !== "string" || !password) {
      redirect("/login?error=1");
    }

    const correctPassword = process.env.ADMIN_SECRET_KEY;

    if (!correctPassword) {
      throw new Error("Konfigurasi ADMIN_SECRET_KEY belum disetel di server.");
    }

    if (password !== correctPassword) {
      redirect("/login?error=1");
    }

    const token = await buatTokenAdmin();

    const cookieStore = await cookies();

    cookieStore.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    redirect("/admin");
  }

  return (
    <>
      {hasError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          ⚠️ Kata sandi salah. Silakan coba lagi.
        </div>
      )}

      <form action={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Kata Sandi Admin
          </label>

          <input
            type="password"
            name="password"
            required
            placeholder="Masukkan kata sandi..."
            className="w-full border p-2 rounded"
          />
        </div>

        <TombolMasuk />
      </form>
    </>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <div className="max-w-md mx-auto mt-12 p-6 border rounded-lg shadow bg-white">
      <h1 className="text-2xl font-bold mb-4">Login Admin PinjamLab</h1>

      <Suspense
        fallback={
          <div className="text-xs text-slate-400 py-4">
            Memuat halaman login...
          </div>
        }
      >
        <LoginFormContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
