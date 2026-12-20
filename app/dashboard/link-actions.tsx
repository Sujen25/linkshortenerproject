"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { FormEvent } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { deleteLinkAction, updateLinkAction } from "./actions";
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

type LinkActionsProps = {
  linkId: number;
  code: string;
  targetUrl: string;
};

export function LinkActions({ linkId, code, targetUrl }: LinkActionsProps) {
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editedTargetUrl, setEditedTargetUrl] = useState(targetUrl);
  const [editedCode, setEditedCode] = useState(code);
  const [editError, setEditError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEditError(null);

    startTransition(async () => {
      const result = await updateLinkAction({
        linkId,
        targetUrl: editedTargetUrl,
        code: editedCode,
      });
      if (!result.success) {
        setEditError(result.error);
        return;
      }

      setEditOpen(false);
      router.refresh();
    });
  }

  function handleDelete() {
    setDeleteError(null);

    startTransition(async () => {
      const result = await deleteLinkAction({ linkId });
      if (!result.success) {
        setDeleteError(result.error);
        return;
      }

      setDeleteOpen(false);
      router.refresh();
    });
  }

  return (
    <div className="flex items-center justify-end gap-1">
      <Dialog
        open={editOpen}
        onOpenChange={(open) => {
          setEditOpen(open);
          if (open) {
            setEditedTargetUrl(targetUrl);
            setEditedCode(code);
            setEditError(null);
          }
        }}
      >
        <DialogTrigger
          render={<Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${code}`} title="Edit link" />}
        >
          <Pencil />
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit short link</DialogTitle>
            <DialogDescription>Update the destination or short code for this link.</DialogDescription>
          </DialogHeader>
          <form className="space-y-5" onSubmit={handleUpdate}>
            <div className="space-y-2">
              <Label htmlFor={`target-url-${linkId}`}>Destination URL</Label>
              <Input
                id={`target-url-${linkId}`}
                type="url"
                autoComplete="url"
                required
                maxLength={2048}
                value={editedTargetUrl}
                onChange={(event) => setEditedTargetUrl(event.target.value)}
                disabled={isPending}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`short-code-${linkId}`}>Short code</Label>
              <div className="flex min-w-0 items-center rounded-lg border border-input bg-background focus-within:ring-3 focus-within:ring-ring/50">
                <span className="shrink-0 pl-3 text-sm text-muted-foreground">sht.ly/</span>
                <Input
                  id={`short-code-${linkId}`}
                  className="border-0 shadow-none focus-visible:ring-0"
                  maxLength={32}
                  pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
                  required
                  value={editedCode}
                  onChange={(event) => setEditedCode(event.target.value)}
                  disabled={isPending}
                />
              </div>
              <p className="text-xs text-muted-foreground">Use letters, numbers, and hyphens.</p>
            </div>
            {editError && <p className="text-sm text-destructive" role="alert">{editError}</p>}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditOpen(false)} disabled={isPending}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving..." : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteOpen}
        onOpenChange={(open) => {
          setDeleteOpen(open);
          if (open) setDeleteError(null);
        }}
      >
        <DialogTrigger
          render={<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${code}`} title="Delete link" />}
        >
          <Trash2 />
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this link?</DialogTitle>
            <DialogDescription>
              This will permanently delete <span className="font-medium text-foreground">sht.ly/{code}</span>.
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {deleteError && <p className="text-sm text-destructive" role="alert">{deleteError}</p>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDeleteOpen(false)} disabled={isPending}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={handleDelete} disabled={isPending}>
              {isPending ? "Deleting..." : "Delete link"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}