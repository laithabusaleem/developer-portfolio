import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/session";
import { logoutAction } from "@/app/admin/actions";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const s = await getAdminSession();
  if (!s.isAdmin) {
    redirect("/admin/login");
  }
  return (
    <div className="min-h-screen border-x border-dashed border-zinc-200/50 dark:border-zinc-800/50">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 text-sm">
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">
              CMS
            </span>
            <Link
              href="/admin"
              className="text-zinc-600 hover:underline dark:text-zinc-300"
            >
              Home
            </Link>
            <Link
              href="/admin/posts"
              className="text-zinc-600 hover:underline dark:text-zinc-300"
            >
              Posts
            </Link>
            <Link
              href="/"
              className="text-zinc-500 hover:underline"
              prefetch={false}
            >
              View site
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <form action={logoutAction}>
              <button
                type="submit"
                className="text-sm text-zinc-500 underline"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
