import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { Link2 } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getLinksForUser } from "@/data/links";
import { CreateLinkDialog } from "./create-link-dialog";
import { LinkActions } from "./link-actions";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function Dashboard() {
  const { userId } = await auth.protect();
  const userLinks = await getLinksForUser(userId);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/dashboard" className="flex items-center gap-2.5" aria-label="Shortly dashboard">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#17221e] text-[#d7ff70]">
              <Link2 className="size-5" />
            </span>
            <span className="text-[19px] font-semibold">shortly</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Suspense fallback={<div className="size-8" />}>
              <UserButton />
            </Suspense>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="text-xs font-semibold uppercase text-[#758f35]">Your link workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Your links</h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              {userLinks.length} {userLinks.length === 1 ? "link" : "links"}
            </p>
            <CreateLinkDialog />
          </div>
        </div>

        {userLinks.length > 0 ? (
          <>
            <div className="mt-7 hidden grid-cols-[minmax(130px,0.8fr)_minmax(0,2fr)_150px_80px] gap-5 px-4 text-[11px] font-semibold uppercase text-muted-foreground sm:grid">
              <span>Short code</span>
              <span>Destination</span>
              <span>Created</span>
              <span className="text-right">Actions</span>
            </div>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {userLinks.map((link) => (
                <li
                  key={link.id}
                  className="grid gap-3 px-4 py-5 sm:grid-cols-[minmax(130px,0.8fr)_minmax(0,2fr)_150px_80px] sm:items-center sm:gap-5"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase text-muted-foreground sm:hidden">Short code</p>
                    <p className="mt-1 truncate text-sm font-semibold text-[#637c2f] sm:mt-0">
                      {link.code}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase text-muted-foreground sm:hidden">Destination</p>
                    <p className="mt-1 break-all text-sm text-muted-foreground sm:mt-0 sm:truncate">
                      {link.targetUrl}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase text-muted-foreground sm:hidden">Created</p>
                    <time
                      className="mt-1 block text-sm tabular-nums text-muted-foreground sm:mt-0"
                      dateTime={link.createdAt.toISOString()}
                    >
                      {new Intl.DateTimeFormat("en", {
                        dateStyle: "medium",
                      }).format(link.createdAt)}
                    </time>
                  </div>
                  <LinkActions linkId={link.id} code={link.code} targetUrl={link.targetUrl} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-xl bg-[#e8edda] text-[#718a39]">
              <Link2 className="size-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">No links yet</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              Your shortened links will show up here once you create one.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
