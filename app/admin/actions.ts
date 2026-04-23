"use server";

import { redirect } from "next/navigation";
import { timingSafeEqual } from "crypto";
import { getAdminSession } from "@/lib/auth/session";

function comparePassword(input: string, expected: string) {
  if (!expected) {
    return false;
  }
  const a = Buffer.from(input, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") || "");
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return { error: "ADMIN_PASSWORD is not set" };
  }
  if (!comparePassword(password, expected)) {
    return { error: "Invalid password" };
  }
  const session = await getAdminSession();
  session.isAdmin = true;
  await session.save();
  redirect("/admin");
}

export async function logoutAction() {
  const session = await getAdminSession();
  session.isAdmin = false;
  await session.save();
  redirect("/admin/login");
}
