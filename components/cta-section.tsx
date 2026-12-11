import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

/**
 * Closing call-to-action. The /images/cta-bg.png asset already carries the
 * violet glow, so the section is transparent and lets it show through; the
 * image is decorative and therefore alt="".
 */
export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden border-t border-white/5"
    >
      <Image
        src="/images/cta-bg.png"
        alt=""
        aria-hidden="true"
        fill
        priority={false}
        unoptimized
        className="-z-10 object-cover opacity-70"
      />

      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:py-28">
        <h2
          id="cta-heading"
          className="text-2xl font-semibold tracking-tight text-white sm:text-[38px]"
        >
          Your next role is one click away
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-400 sm:text-base">
          Join 15,000+ job seekers who let HireLoop do the searching. Create a
          free profile and start getting matched today.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/sign-up"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#585df2] px-7 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(88,93,242,0.9)] transition hover:bg-[#494ee0]"
          >
            Get Started — it&apos;s free
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 px-7 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/5"
          >
            I already have an account
          </Link>
        </div>
      </div>
    </section>
  )
}
