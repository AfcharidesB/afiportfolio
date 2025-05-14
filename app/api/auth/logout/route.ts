import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = cookies();

  // Clear the auth cookie
  (await cookieStore).set("auth", "", {
    expires: new Date(0),
    path: "/",
  });

  return NextResponse.json({ success: true });
}
