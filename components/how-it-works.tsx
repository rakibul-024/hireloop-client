import { UserRound, Sparkles, Send, type LucideIcon } from "lucide-react"

/**
 * "How it works" — the three steps from sign-up to offer. Purely presentational,
 * so it stays a server component like the other homepage sections.
 */
const steps: {
  step: string
  title: string
  description: string
  Icon: LucideIcon
}[] = [
  {
    step: "01",
    title: "Create your profile",
    description:
      "Sign up as a Job Seeker or Recruiter in under a minute. Add your skills once — your profile becomes your résumé.",
    Icon: UserRound,
  },
  {
    step: "02",
    title: "Get matched",
    description:
      "We rank live openings against your profile and surface the roles worth your time, with salary ranges up front.",
    Icon: Sparkles,
  },
  {
    step: "03",
    title: "Apply & track",
    description:
      "Apply with one click and follow every application — submitted, viewed, interview — from a single dashboard.",
    Icon: Send,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative border-y border-white/5 bg-[#08080a]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="font-mono text-[10px] tracking-widest text-[#6065f3] uppercase">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[34px]"
          >
            From sign-up to offer in three steps
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
            No spreadsheets, no chasing recruiters. HireLoop keeps the whole
            journey in one place.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
          {steps.map(({ step, title, description, Icon }) => (
            <li
              key={step}
              className="relative rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute top-5 right-5 font-mono text-sm text-zinc-700"
              >
                {step}
              </span>
              <span className="grid size-11 place-items-center rounded-xl bg-[#585df2]/15 text-[#787cf7]">
                <Icon aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-5 text-base font-semibold text-white sm:text-lg">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
