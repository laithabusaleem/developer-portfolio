import type { Metadata } from "next";
import { siteConfig } from "@/lib/env";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message. I read every note.",
  openGraph: {
    title: `Contact — ${siteConfig.name}`,
    description: "Send a message. I read every note.",
    url: `${siteConfig.url}/contact`,
  },
  twitter: {
    title: `Contact — ${siteConfig.name}`,
    description: "Send a message. I read every note.",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Contact
      </h1>
      <p className="text-zinc-600 dark:text-zinc-300">
        Have a project in mind or a question about a post? Drop a line — emails
        are sent with Resend.
      </p>
      <ContactForm />
    </div>
  );
}
