import { Star } from "lucide-react"

/**
 * Social proof: three testimonials covering both sides of the marketplace
 * (a job seeker, a recruiter, and a hired candidate). Avatars are initial
 * monograms so no extra image assets are needed.
 */
const reviews: {
  quote: string
  name: string
  role: string
  initials: string
  accent: string
}[] = [
  {
    quote:
      "I stopped trawling five job boards a day. HireLoop surfaced three roles that actually matched my stack — I signed an offer within two weeks.",
    name: "Ayesha Rahman",
    role: "Frontend Engineer, hired via HireLoop",
    initials: "AR",
    accent: "from-violet-500/30 to-fuchsia-500/20 text-violet-200",
  },
  {
    quote:
      "As a recruiter, the match score saves us days of screening. Every applicant we've interviewed through HireLoop has been genuinely qualified.",
    name: "Daniel Okafor",
    role: "Talent Lead, Northwind Labs",
    initials: "DO",
    accent: "from-sky-500/30 to-cyan-500/20 text-sky-200",
  },
  {
    quote:
      "The salary ranges shown before applying were the best part — no more negotiating blind. It made the whole process feel transparent.",
    name: "Mei Tanaka",
    role: "Product Designer, hired via HireLoop",
    initials: "MT",
    accent: "from-emerald-500/30 to-teal-500/20 text-emerald-200",
  },
]

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative border-y border-white/5 bg-[#08080a]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="font-mono text-[10px] tracking-widest text-[#6065f3] uppercase">
            Reviews
          </p>
          <h2
            id="reviews-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[34px]"
          >
            Loved by seekers and hiring teams alike
          </h2>
          <div
            className="mt-4 flex items-center justify-center gap-1.5 text-sm text-zinc-400"
            aria-label="Rated 4.9 out of 5"
          >
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={15}
                  className="fill-amber-400 text-amber-400"
                />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-white">4.9</strong> / 5 from
              2,400+ reviews
            </span>
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
          {reviews.map(({ quote, name, role, initials, accent }) => (
            <li key={name}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-7">
                <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      aria-hidden="true"
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </span>

                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{quote}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                  <span
                    aria-hidden="true"
                    className={`grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-sm font-semibold ${accent}`}
                  >
                    {initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-white">
                      {name}
                    </span>
                    <span className="block truncate text-xs text-zinc-500">
                      {role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
