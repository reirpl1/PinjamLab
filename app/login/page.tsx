import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { buatTokenAdmin } from "@/lib/admin-session";

export default function LoginPage() {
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
    <div className="max-w-md mx-auto mt-12 p-6 border rounded-lg shadow bg-white">
      <h1 className="text-2xl font-bold mb-4">Login Admin PinjamLab</h1>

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

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Masuk
        </button>
      </form>
    </div>
  );
}
