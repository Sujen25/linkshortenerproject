"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { FormEvent } from "react";
import { Plus } from "lucide-react";
import { createLinkAction } from "./actions";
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

export function CreateLinkDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [targetUrl, setTargetUrl] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await createLinkAction({ targetUrl, code });
      if (!result.success) {
        setError(result.error);
        return;
      }

      setOpen(false);
      setTargetUrl("");
      setCode("");
      router.refresh();
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) setError(null);
      }}
    >
      <DialogTrigger
        render={
          <Button className="h-10 gap-2 rounded-full bg-[#17221e] px-4 text-white hover:bg-[#2b3932]" />
        }
      >
        <Plus />
        Create link
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create a short link</DialogTitle>
          <DialogDescription>
            Add the page you want to share and choose a memorable code, or let us generate one.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="target-url">Destination URL</Label>
            <Input
              id="target-url"
              name="targetUrl"
              type="url"
              placeholder="https://example.com/your-page"
              autoComplete="url"
              required
              maxLength={2048}
              value={targetUrl}
              onChange={(event) => setTargetUrl(event.target.value)}
              disabled={isPending}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="short-code">Custom short code <span className="font-normal text-[#929991]">(optional)</span></Label>
            <div className="flex min-w-0 items-center rounded-lg border border-input bg-background focus-within:ring-3 focus-within:ring-ring/50">
              <span className="shrink-0 pl-3 text-sm text-muted-foreground">sht.ly/</span>
              <Input
                id="short-code"
                name="code"
                className="border-0 shadow-none focus-visible:ring-0"
                placeholder="summer-sale"
                maxLength={32}
                pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                disabled={isPending}
              />
            </div>
            <p className="text-xs text-muted-foreground">Use letters, numbers, and hyphens.</p>
          </div>
          {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}