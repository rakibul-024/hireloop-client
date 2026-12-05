"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const NavbarPage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full px-4 pt-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/5 bg-[#1b1b1e] px-6 py-3.5 shadow-lg">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Hireloop Logo"
            width={130}
            height={36}
            priority
            className="h-auto w-auto object-contain"
          />
        </Link>

        {/* Desktop Links & Actions */}
        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-8 text-sm font-medium text-zinc-200">
            <Link
              href="/browse-jobs"
              className="transition-colors hover:text-white"
            >
              Browse Jobs
            </Link>
            <Link
              href="/company"
              className="transition-colors hover:text-white"
            >
              Company
            </Link>
            <Link
              href="/pricing"
              className="transition-colors hover:text-white"
            >
              Pricing
            </Link>
          </div>

          {/* Vertical Divider */}
          <div className="h-5 w-[1px] bg-zinc-700" />

          {/* Auth Buttons */}
          <div className="flex items-center gap-6">
            <Link
              href="/sign-in"
              className="text-sm font-medium text-[#6065f3] transition-colors hover:text-[#787cf7]"
            >
              Sign In
            </Link>
            <Link
              href="/get-started"
              className="rounded-xl bg-[#585df2] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#494ee0]"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-zinc-300 hover:text-white md:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="mx-auto mt-2 flex max-w-6xl flex-col gap-4 rounded-2xl border border-white/5 bg-[#1b1b1e] p-6 text-sm font-medium text-zinc-200 md:hidden">
          <Link href="/browse-jobs" onClick={() => setIsOpen(false)}>
            Browse Jobs
          </Link>
          <Link href="/company" onClick={() => setIsOpen(false)}>
            Company
          </Link>
          <Link href="/pricing" onClick={() => setIsOpen(false)}>
            Pricing
          </Link>
          <hr className="border-zinc-800" />
          <Link
            href="/sign-in"
            onClick={() => setIsOpen(false)}
            className="text-[#6065f3]"
          >
            Sign In
          </Link>
          <Link
            href="/get-started"
            onClick={() => setIsOpen(false)}
            className="rounded-xl bg-[#585df2] py-2.5 text-center text-white"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
};

export default NavbarPage;