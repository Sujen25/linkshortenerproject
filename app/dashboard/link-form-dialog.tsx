"use client";

import { Pencil, Plus } from "lucide-react";
import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { createLink, updateLink, type LinkFormState } from "./actions";

type LinkValues = { id: number; slug: string; targetUrl: string };

function LinkForm({ link, onSuccess }: { link?: LinkValues; onSuccess: () => void }) {
  const [slug, setSlug] = useState(link?.slug ?? "");
  const [targetUrl, setTargetUrl] = useState(link?.targetUrl ?? "");

  const [state, formAction, pending] = useActionState(
    async (prev: LinkFormState, formData: FormData) => {
      const result = link
        ? await updateLink(link.id, prev, formData)
        : await createLink(prev, formData);
      if (result?.ok) onSuccess();
      return result;
    },
    undefined,
  );

  return (
    <form action={formAction} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="targetUrl">Destination URL</Label>
        <Input
          id="targetUrl"
          name="targetUrl"
          type="url"
          placeholder="https://example.com/a/very/long/url"
          required
          value={targetUrl}
          onChange={(event) => setTargetUrl(event.target.value)}
          aria-invalid={Boolean(state?.errors?.targetUrl)}
          aria-describedby={state?.errors?.targetUrl ? "targetUrl-error" : undefined}
        />
        {state?.errors?.targetUrl ? (
          <p id="targetUrl-error" className="text-sm text-destructive">
            {state.errors.targetUrl[0]}
          </p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="slug">Slug</Label>
        <Input
          id="slug"
          name="slug"
          placeholder="summer-launch"
          required
          maxLength={64}
          autoComplete="off"
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          aria-invalid={Boolean(state?.errors?.slug)}
          aria-describedby={state?.errors?.slug ? "slug-error" : undefined}
        />
        {state?.errors?.slug ? (
          <p id="slug-error" className="text-sm text-destructive">
            {state.errors.slug[0]}
          </p>
        ) : null}
      </div>
      <p role="alert" aria-live="polite" className="text-sm text-destructive empty:hidden">
        {state?.message}
      </p>
      <DialogFooter>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : link ? "Save changes" : "Create link"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function LinkFormDialog({ link }: { link?: LinkValues }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {link ? (
        <DialogTrigger
          render={<Button variant="ghost" size="icon-sm" aria-label={`Edit ${link.slug}`} />}
        >
          <Pencil />
        </DialogTrigger>
      ) : (
        <DialogTrigger render={<Button />}>
          <Plus /> New link
        </DialogTrigger>
      )}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{link ? "Edit link" : "Create a link"}</DialogTitle>
          <DialogDescription>
            {link
              ? "Change where this short link goes, or rename it."
              : "Choose a slug for your short link and where it should send people."}
          </DialogDescription>
        </DialogHeader>
        <LinkForm link={link} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
