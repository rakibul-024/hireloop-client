"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Loader2,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Building2,
} from "lucide-react";
import { GoogleIcon, GithubIcon } from "./social-icons";
import { authClient } from "@/lib/auth-client";
import { ROLE_BLURBS, ROLE_LABELS, SIGN_UP_ROLES, type SignUpRole } from "@/lib/roles";
import { cn } from "@/lib/utils";

type Mode = "sign-in" | "sign-up";
type Provider = "google" | "github";

const ROLE_ICONS: Record<SignUpRole, typeof Briefcase> = {
  "job-seeker": Briefcase,
  recruiter: Building2,
};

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
  provider,
  icon: Icon,
  iconClass,
  busy,
  onClick,
}: {
  label: string;
  provider: Provider;
  icon: typeof GoogleIcon;
  iconClass?: string;
  busy: boolean;
  onClick: (provider: Provider) => void;
}) {
  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => onClick(provider)}
      className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.07] active:translate-y-px disabled:pointer-events-none disabled:opacity-60"
    >
      {busy ? (
        <Loader2 className="size-4 animate-spin text-zinc-400" />
      ) : (
        <Icon className={cn("size-4", iconClass)} />
      )}
      {label}
    </button>
  );
}

export function AuthForm({ mode }: { mode: Mode }) {
  const isSignUp = mode === "sign-up";

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState<SignUpRole>("job-seeker");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<
    { kind: "email" } | { kind: "social"; provider: Provider } | null
  >(null);

  const { data: session, isPending: sessionPending } = authClient.useSession();
  const router = useRouter();
  const busy = status !== null;

  function isBusy(kind: "email" | Provider) {
    if (!status) return false;
    return status.kind === "email"
      ? kind === "email"
      : status.kind === "social" && status.provider === kind;
  }

  async function handleSocial(provider: Provider) {
    if (busy) return;
    setError(null);
    setStatus({ kind: "social", provider });

    try {
      const { data, error } = await authClient.signIn.social({
        provider,
        callbackURL: "/",
      });

      if (error) {
        setError(error.message || `Could not sign in with ${provider}`);
        setStatus(null);
        return;
      }

      // better-auth auto-navigates when `redirect` is true; otherwise follow
      // the returned URL ourselves.
      if (data?.url && !data.redirect) {
        window.location.href = data.url;
        return;
      }
      setStatus(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError(null);

    const fields = Object.fromEntries(new FormData(event.currentTarget).entries());
    console.log(`[${mode}] form data collected:`, fields);

    setStatus({ kind: "email" });

    try {
      const result = isSignUp
        ? await authClient.signUp.email({
            name: fullName.trim(),
            email: email.trim(),
            password,
            role,
          })
        : await authClient.signIn.email({
            email: email.trim(),
            password,
            rememberMe: true,
          });

      if (result.error) {
        setError(result.error.message || "Authentication failed");
        setStatus(null);
        return;
      }

      console.log(`[${mode}] success:`, result.data);
      // Session cookie is already set — go home so server + client see it.
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus(null);
    }
  }

  return (
    <>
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
          <SocialButton
            label="Google"
            provider="google"
            icon={GoogleIcon}
            busy={isBusy("google")}
            onClick={handleSocial}
          />
          <SocialButton
            label="GitHub"
            provider="github"
            icon={GithubIcon}
            busy={isBusy("github")}
            onClick={handleSocial}
          />
        </div>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-white/10" />
          <span className="text-xs tracking-wide text-zinc-600 uppercase">
            or continue with email
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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

          {isSignUp ? (
            <div>
              <span id="role-label" className={labelClass}>
                I am a…
              </span>
              <div
                role="radiogroup"
                aria-labelledby="role-label"
                className="grid grid-cols-2 gap-2.5"
              >
                {SIGN_UP_ROLES.map((option) => {
                  const Icon = ROLE_ICONS[option];
                  const selected = role === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setRole(option)}
                      className={cn(
                        "rounded-lg border px-3 py-3 text-left transition",
                        selected
                          ? "border-violet-500/70 bg-violet-500/10 shadow-[0_0_20px_-8px_rgba(139,92,246,0.7)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]",
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <Icon
                          className={cn(
                            "size-4",
                            selected ? "text-violet-400" : "text-zinc-500",
                          )}
                        />
                        <span
                          className={cn(
                            "text-sm font-medium",
                            selected ? "text-white" : "text-zinc-300",
                          )}
                        >
                          {ROLE_LABELS[option]}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-zinc-500">
                        {ROLE_BLURBS[option]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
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
            placeholder={isSignUp ? "Create a password (min 6 chars)" : "Enter your password"}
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
              <Link
                href="/terms"
                className="text-zinc-400 underline underline-offset-2 hover:text-violet-400"
              >
                Terms
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-zinc-400 underline underline-offset-2 hover:text-violet-400"
              >
                Privacy Policy
              </Link>
              .
            </p>
          )}

          {error ? (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs leading-relaxed text-red-300"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-violet-500 to-violet-700 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.9)] transition hover:brightness-110 active:translate-y-px disabled:pointer-events-none disabled:opacity-70"
          >
            {isBusy("email") ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {isSignUp ? "Creating account" : "Signing in"}
              </>
            ) : (
              <>
                {isSignUp ? "Create account" : "Sign in"}
                <ArrowRight className="size-4" />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-500">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-medium text-violet-400 transition hover:text-violet-300"
              >
                Sign in
              </Link>
            </>
          ) : (
            <>
              Don&apos;t have an account?{" "}
              <Link
                href="/sign-up"
                className="font-medium text-violet-400 transition hover:text-violet-300"
              >
                Sign up
              </Link>
            </>
          )}
        </p>
      </div>

      {/* Live session status — proof that the auth actually worked */}
      {!sessionPending && session?.user ? (
        <div className="mt-4 flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm">
          <span className="flex min-w-0 items-center gap-2 text-emerald-300">
            <CheckCircle2 className="size-4 shrink-0" />
            <span className="truncate">
              Signed in as <span className="font-medium">{session.user.email}</span>
              {session.user.role ? (
                <span className="ml-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-300">
                  {ROLE_LABELS[session.user.role] ?? session.user.role}
                </span>
              ) : null}
            </span>
          </span>
          <button
            type="button"
            onClick={() => authClient.signOut()}
            className="shrink-0 rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10"
          >
            Sign out
          </button>
        </div>
      ) : null}
    </>
  );
}
