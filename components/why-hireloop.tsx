import {
  BadgeCheck,
  Search,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react"

/**
 * "Why HireLoop" — the four reasons to use the platform. Sits right after the
 * hero so visitors understand the value before the stats block.
 */
const reasons: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Smart Job Matching",
    description:
      "Our match score ranks every opening against your skills and preferences, so the roles that fit you rise to the top.",
    Icon: Sparkles,
  },
  {
    title: "Verified Companies",
    description:
      "Every hiring company is reviewed before it can post. No ghost jobs, no expired listings — just real openings.",
    Icon: BadgeCheck,
  },
  {
    title: "One-Click Apply",
    description:
      "Your profile doubles as your résumé. Apply with a single click and track every application from one dashboard.",
    Icon: Search,
  },
  {
    title: "Salary Insights",
    description:
      "See real market rates for every role and location before you interview, so you always know your worth.",
    Icon: TrendingUp,
  },
]

export function WhyHireLoop() {
  return (
    <section
      id="features"
      aria-labelledby="why-hireloop-heading"
      className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[640px] text-center">
        <p className="font-mono text-[10px] tracking-widest text-[#6065f3] uppercase">
          Why HireLoop
        </p>
        <h2
          id="why-hireloop-heading"
          className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[34px]"
        >
          Built to end the job search grind
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
          Most job boards make you dig through noise. HireLoop does the
          filtering for you — here&apos;s how.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
        {reasons.map(({ title, description, Icon }) => (
          <article
            key={title}
            className="group rounded-2xl border border-white/10 bg-gradient-to-b from-[#08080a] to-[#141417] p-6 transition-colors hover:border-violet-500/40 sm:p-7"
          >
            <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-[#1b1b1e] text-[#787cf7] transition-colors group-hover:bg-violet-500/15">
              <Icon aria-hidden="true" size={20} />
            </span>
            <h3 className="mt-5 text-base font-semibold text-white sm:text-lg">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
