import { NextRequest, NextResponse } from "next/server";
import { verifikasiTokenAdmin } from "@/lib/admin-session";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("admin_session")?.value;

  const valid = await verifikasiTokenAdmin(token);

  if (!valid) {
    const response = NextResponse.redirect(new URL("/login", request.url));

    response.cookies.delete("admin_session");

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
