"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Loader2, LogOut, UserRound } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { UserAvatar } from "@/components/user-avatar";
import { cn } from "@/lib/utils";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
};

/**
 * Profile picture in the navbar. Clicking it opens a small menu with
 * "My Account" and "Log out".
 */
export function UserMenu({ user }: { user: SessionUser }) {
  const [open, setOpen] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close when clicking outside or pressing Escape.
  React.useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  async function handleSignOut() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await authClient.signOut();
      setOpen(false);
      router.push("/sign-in");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open account menu"
        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pr-2.5 pl-1 transition-colors hover:bg-white/[0.08]"
      >
        <UserAvatar user={user} size={30} />
        <span className="hidden max-w-28 truncate text-sm font-medium text-zinc-200 lg:block">
          {user.name}
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-zinc-400 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-full right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-white/10 bg-[#16161a] shadow-2xl"
        >
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <UserAvatar user={user} size={38} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{user.name}</p>
              <p className="truncate text-xs text-zinc-500">{user.email}</p>
            </div>
          </div>

          <div className="p-1.5">
            <Link
              href="/account"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              <UserRound className="size-4 text-zinc-400" />
              My Account
            </Link>

            <button
              type="button"
              role="menuitem"
              onClick={handleSignOut}
              disabled={loggingOut}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.07] hover:text-white disabled:opacity-60"
            >
              {loggingOut ? (
                <Loader2 className="size-4 animate-spin text-zinc-400" />
              ) : (
                <LogOut className="size-4 text-zinc-400" />
              )}
              Log out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
