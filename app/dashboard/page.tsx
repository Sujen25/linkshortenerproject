import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { Suspense } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { links } from "@/db/schema";
import db from "@/lib/drizzle";

import { CopyButton } from "./copy-button";
import { DeleteLinkDialog } from "./delete-link-dialog";
import { LinkFormDialog } from "./link-form-dialog";

const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

async function getOrigin() {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const protocol = headerList.get("x-forwarded-proto") ?? (isLocal ? "http" : "https");
  return `${protocol}://${host}`;
}

export default async function Dashboard() {
  const { userId } = await auth.protect();

  const [userLinks, origin] = await Promise.all([
    db
      .select({
        id: links.id,
        slug: links.slug,
        targetUrl: links.targetUrl,
        createdAt: links.createdAt,
      })
      .from(links)
      .where(eq(links.userId, userId))
      .orderBy(desc(links.createdAt)),
    getOrigin(),
  ]);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <header className="flex justify-end py-6">
        <Suspense>
          <UserButton />
        </Suspense>
      </header>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Your links</h1>
        <LinkFormDialog />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Short link</TableHead>
            <TableHead>Destination</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {userLinks.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
                You have no links yet. Create your first one to get started.
              </TableCell>
            </TableRow>
          ) : (
            userLinks.map((link) => {
              const shortUrl = `${origin}/${link.slug}`;
              return (
                <TableRow key={link.id}>
                  <TableCell className="font-medium">
                    <span className="inline-flex items-center gap-1">
                      {shortUrl}
                      <CopyButton text={shortUrl} />
                    </span>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">
                    <a
                      href={link.targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {link.targetUrl}
                    </a>
                  </TableCell>
                  <TableCell>{dateFormatter.format(link.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <span className="inline-flex gap-1">
                      <LinkFormDialog link={link} />
                      <DeleteLinkDialog id={link.id} slug={link.slug} />
                    </span>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </main>
  );
}
