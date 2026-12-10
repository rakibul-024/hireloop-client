"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Loader2, LogOut, Menu, UserRound } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";
import { UserAvatar } from "@/components/user-avatar";
import { UserMenu } from "@/components/user-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Browse Jobs", href: "/browse-jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

const NavbarPage = () => {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const router = useRouter();

  // Live session: `data.user` exists only while the visitor is signed in.
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user ?? null;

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
    <header className="w-full px-3 pt-4 sm:px-6 sm:pt-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#1b1b1e] px-4 py-3 shadow-lg sm:px-6 sm:py-3.5">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/images/logo.png"
            alt="Hireloop Logo"
            width={130}
            height={36}
            priority
            unoptimized
            className="h-7 w-auto object-contain sm:h-8"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          <div className="flex items-center gap-6 text-sm font-medium text-zinc-200 lg:gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Separator orientation="vertical" className="h-5 bg-zinc-700" />

          <div className="flex items-center gap-3 lg:gap-4">
            {!isPending && user ? (
              <UserMenu user={user} />
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#6065f3] transition-colors hover:bg-white/5 hover:text-[#787cf7]"
                >
                  Sign In
                </Link>

                <Link
                  href="/get-started"
                  className="rounded-xl bg-[#585df2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#494ee0]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Signed in? Show the profile picture menu next to the hamburger. */}
          {!isPending && user ? <UserMenu user={user} /> : null}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex h-9 w-9 items-center justify-center rounded-md text-zinc-300 transition-colors hover:bg-white/5 hover:text-white" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[82vw] max-w-xs border-white/10 bg-[#1b1b1e] text-zinc-100"
            >
              <SheetHeader className="text-left">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center"
                >
                  <Image
                    src="/images/logo.png"
                    alt="Hireloop Logo"
                    width={120}
                    height={32}
                    unoptimized
                    className="h-7 w-auto object-contain"
                  />
                </Link>
              </SheetHeader>

              <div className="mt-8 flex flex-col gap-4 text-base font-medium">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}

                <Separator className="my-2 bg-zinc-800" />

                {!isPending && user ? (
                  <>
                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                      <UserAvatar user={user} size={38} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-zinc-500">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/account"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <UserRound className="size-4 text-zinc-400" />
                      My Account
                    </Link>

                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={loggingOut}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-60"
                    >
                      {loggingOut ? (
                        <Loader2 className="size-4 animate-spin text-zinc-400" />
                      ) : (
                        <LogOut className="size-4 text-zinc-400" />
                      )}
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/sign-in"
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-2 py-2 text-base font-medium text-[#6065f3] transition-colors hover:bg-white/5 hover:text-[#787cf7]"
                    >
                      Sign In
                    </Link>

                    <Link
                      href="/get-started"
                      onClick={() => setOpen(false)}
                      className="mt-1 w-full rounded-xl bg-[#585df2] py-3 text-center text-base font-medium text-white transition-colors hover:bg-[#494ee0]"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default NavbarPage;