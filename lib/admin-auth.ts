import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifikasiTokenAdmin } from "@/lib/admin-session";

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;

  const valid = await verifikasiTokenAdmin(token);

  if (!valid) {
    redirect("/login");
  }
}
