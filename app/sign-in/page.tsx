import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign in | HireLoop",
  description: "Sign in to your HireLoop account",
};

export default function SignInPage() {
  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-16">
      {/* decorative violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div className="relative w-full max-w-md">
        <AuthForm mode="sign-in" />
      </div>
    </main>
  );
}
