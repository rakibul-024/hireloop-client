"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, EyeOff, Loader2, Mail, Lock, User, ArrowRight } from "lucide-react";
import { GoogleIcon, GithubIcon } from "./social-icons";
import { cn } from "@/lib/utils";

type Mode = "sign-in" | "sign-up";

const inputClass =
  "h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-violet-500/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20";

const labelClass = "mb-1.5 block text-xs font-medium text-zinc-400";

function Field({
  id,
  label,
  type = "text",
  name,
  placeholder,
  autoComplete,
  value,
  onChange,
  icon: Icon,
  trailing,
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  name: string;
  placeholder: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  icon: typeof Mail;
  trailing?: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-500" />
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(inputClass, "pl-10", trailing ? "pr-11" : undefined)}
        />
        {trailing ? (
          <div className="absolute top-1/2 right-1.5 -translate-y-1/2">{trailing}</div>
        ) : null}
      </div>
    </div>
  );
}

function SocialButton({
  label,
  icon: Icon,
  iconClass,
}: {
  label: string;
  icon: typeof GoogleIcon;
  iconClass?: string;
}) {
  return (
    <button
      type="button"
      className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.07] active:translate-y-px"
    >
      <Icon className={cn("size-4", iconClass)} />
      {label}
    </button>
  );
}

export function AuthForm({ mode }: { mode: Mode }) {
  const isSignUp = mode === "sign-up";

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [hint, setHint] = React.useState<string | null>(null);

  // NOTE: This only collects the form data. No validation rules and no
  // request are sent yet — wire it to better-auth later.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const payload = {
      mode,
      ...data,
      submittedAt: new Date().toISOString(),
    };

    console.log(`[${mode}] collected form data:`, payload);

    setIsSubmitting(true);
    setHint("Form data collected — check the browser console.");
    window.setTimeout(() => setIsSubmitting(false), 600);
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d0d12]/85 p-8 shadow-[0_0_60px_-18px_rgba(139,92,246,0.45)] backdrop-blur-xl">
      {/* Toggle between the two pages */}
      <div
        role="tablist"
        aria-label="Authentication mode"
        className="mb-7 flex rounded-lg border border-white/10 bg-white/[0.03] p-1"
      >
        <Link
          role="tab"
          aria-selected={!isSignUp}
          href="/sign-in"
          className={cn(
            "flex-1 rounded-md py-1.5 text-center text-sm font-medium transition",
            !isSignUp
              ? "bg-white/10 text-white shadow-sm"
              : "text-zinc-500 hover:text-zinc-300",
          )}
        >
          Sign in
        </Link>
        <Link
          role="tab"
          aria-selected={isSignUp}
          href="/sign-up"
          className={cn(
            "flex-1 rounded-md py-1.5 text-center text-sm font-medium transition",
            isSignUp
              ? "bg-white/10 text-white shadow-sm"
              : "text-zinc-500 hover:text-zinc-300",
          )}
        >
          Sign up
        </Link>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight text-white">
        {isSignUp ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-1.5 text-sm text-zinc-500">
        {isSignUp
          ? "Start hiring smarter or find your next role."
          : "Sign in to continue your journey on HireLoop."}
      </p>

      <div className="mt-6 flex gap-3">
        <SocialButton label="Google" icon={GoogleIcon} />
        <SocialButton label="GitHub" icon={GithubIcon} />
      </div>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-xs tracking-wide text-zinc-600 uppercase">
          or continue with email
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
        {isSignUp ? (
          <Field
            id="name"
            label="Full name"
            name="name"
            type="text"
            placeholder="Jane Doe"
            autoComplete="name"
            value={fullName}
            onChange={setFullName}
            icon={User}
          />
        ) : null}

        <Field
          id="email"
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          icon={Mail}
        />

        <Field
          id="password"
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder={isSignUp ? "Create a password" : "Enter your password"}
          autoComplete={isSignUp ? "new-password" : "current-password"}
          value={password}
          onChange={setPassword}
          icon={Lock}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="rounded-md p-2 text-zinc-500 transition hover:text-zinc-300"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          }
        />

        {!isSignUp ? (
          <div className="flex justify-end pt-0.5">
            <Link
              href="/sign-in"
              className="text-xs text-zinc-500 transition hover:text-violet-400"
            >
              Forgot password?
            </Link>
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-zinc-600">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="text-zinc-400 underline underline-offset-2 hover:text-violet-400">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-zinc-400 underline underline-offset-2 hover:text-violet-400">
              Privacy Policy
            </Link>
            .
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-violet-500 to-violet-700 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.9)] transition hover:brightness-110 active:translate-y-px disabled:pointer-events-none disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Please wait
            </>
          ) : (
            <>
              {isSignUp ? "Create account" : "Sign in"}
              <ArrowRight className="size-4" />
            </>
          )}
        </button>

        {hint ? (
          <p className="text-center text-xs text-emerald-400/90" role="status">
            {hint}
          </p>
        ) : null}
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        {isSignUp ? (
          <>
            Already have an account?{" "}
            <Link href="/sign-in" className="font-medium text-violet-400 transition hover:text-violet-300">
              Sign in
            </Link>
          </>
        ) : (
          <>
            Don&apos;t have an account?{" "}
            <Link href="/sign-up" className="font-medium text-violet-400 transition hover:text-violet-300">
              Sign up
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
