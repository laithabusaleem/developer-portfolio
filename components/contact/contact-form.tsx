"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">(
    "idle",
  );
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErr("");
    const fd = new FormData(e.currentTarget);
    const body = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      message: String(fd.get("message") || ""),
    };
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const j = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setStatus("err");
      setErr(j.error || "Could not send");
      return;
    }
    setStatus("ok");
    (e.currentTarget as HTMLFormElement).reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label
          className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          htmlFor="name"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          maxLength={120}
          className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
        />
      </div>
      <div>
        <label
          className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          htmlFor="email"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={320}
          className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
        />
      </div>
      <div>
        <label
          className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          htmlFor="message"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={6}
          className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(
          "w-full rounded-lg py-2.5 text-sm font-medium text-white",
          "bg-zinc-900 hover:bg-zinc-800",
          "dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white",
          status === "sending" && "opacity-60",
        )}
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>
      {status === "ok" && (
        <p className="text-sm text-emerald-600 dark:text-emerald-400">
          Thanks — your message is on its way.
        </p>
      )}
      {status === "err" && err && (
        <p className="text-sm text-red-600 dark:text-red-400">{err}</p>
      )}
    </form>
  );
}
