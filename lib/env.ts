function required(name: string, value: string | undefined) {
  if (!value) {
    if (process.env.NODE_ENV === "development") {
      return "";
    }
    throw new Error(`Missing env: ${name}`);
  }
  return value;
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const siteConfig = {
  name: "Alex Developer",
  title: "Alex Developer",
  description:
    "Full-stack developer building fast, accessible web products with modern tooling.",
  author: "Alex Developer",
  url: siteUrl,
  links: {
    github: "https://github.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  ogImage: "/og.png",
} as const;

export function getResendConfig() {
  return {
    apiKey: required("RESEND_API_KEY", process.env.RESEND_API_KEY),
    from: process.env.RESEND_FROM || "onboarding@resend.dev",
    to: process.env.CONTACT_TO_EMAIL || "you@example.com",
  };
}
