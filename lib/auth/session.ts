import { getIronSession, type IronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";

export type AdminSession = {
  isAdmin?: boolean;
};

function getSecret() {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) {
    return s;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET must be at least 32 characters in production");
  }
  return "dev_only_secret_replace_with_32+_chars_!!";
}

export const sessionOptions: SessionOptions = {
  cookieName: "portfolio_admin",
  password: getSecret(),
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    httpOnly: true,
  },
};

export async function getAdminSession(): Promise<IronSession<AdminSession>> {
  return getIronSession<AdminSession>(await cookies(), sessionOptions);
}
