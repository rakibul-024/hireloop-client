import Image from "next/image";
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  Search,
  Star,
  Users,
} from "lucide-react";

type HeroSectionProps = {
  globeSrc?: string;
  searchAction?: string;
};

const trends = ["Product Designer", "AI Engineering", "DevOps Engineer"];

const stats = [
  { value: "50K", label: "Active Jobs", Icon: BriefcaseBusiness },
  { value: "12K", label: "Companies", Icon: Building2 },
  { value: "2M", label: "Job Seekers", Icon: Users },
  { value: "97%", label: "Satisfaction Rate", Icon: Star },
];

/**
 * The magenta glow at the top of /images/globe.png is clipped away by pulling
 * the image up by 45% of its own width. The pink only spans the top ~540px of
 * the 1440px-wide asset (its alpha is already <20 by then), so the visible part
 * starts at the starfield and the blue halo — exactly what the design shows.
 * The section's `overflow-hidden` performs the actual clipping.
 */
const GLOBE_WIDTH = "max(560px, min(96vw, 1400px))";
const GLOBE_CROP = "-mt-[45%]";

export default function HeroSection({
  globeSrc = "/images/globe.png",
  searchAction = "/jobs",
}: HeroSectionProps) {
  return (
    <div className="relative overflow-hidden bg-[#050506] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_55%_100%_at_50%_-15%,rgba(88,93,242,0.13),transparent_65%)]"
      />

      <main className="relative">
        {/* ---------------------------------------------------- intro block */}
        <section className="relative z-20 mx-auto max-w-4xl px-5 pt-9 text-center sm:pt-36">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-gradient-to-r from-transparent to-white/25 sm:block sm:w-32"
            />
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141417] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wide text-zinc-400">
              <BriefcaseBusiness
                aria-hidden="true"
                size={13}
                className="text-orange-400"
              />
              <strong className="font-semibold text-white">50,000+</strong>
              <span>new jobs this month</span>
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-gradient-to-l from-transparent to-white/25 sm:block sm:w-32"
            />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-[54px]">
            Find Your Dream Job Today
          </h1>

          <p className="mx-auto mt-4 max-w-[720px] text-[15px] leading-relaxed text-zinc-400 sm:text-xl">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>

          <form
            role="search"
            action={searchAction}
            method="get"
            className="mx-auto mt-8 flex max-w-3xl items-center gap-1 rounded-2xl border border-white/10 bg-[#111114] p-1.5 shadow-[0_10px_50px_rgba(0,0,0,0.55)] sm:gap-2"
          >
            <label className="flex min-w-0 flex-1 items-center gap-2 px-3">
              <Search
                aria-hidden="true"
                size={17}
                className="shrink-0 text-zinc-500"
              />
              <span className="sr-only">Job title, skill or company</span>
              <input
                name="q"
                placeholder="Job title, skill or company"
                className="w-full min-w-0 bg-transparent py-2 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none"
              />
            </label>

            <span
              aria-hidden="true"
              className="h-6 w-px shrink-0 bg-white/10"
            />

            <label className="flex min-w-0 flex-1 items-center gap-2 px-3">
              <MapPin
                aria-hidden="true"
                size={17}
                className="shrink-0 text-zinc-500"
              />
              <span className="sr-only">Location or remote</span>
              <input
                name="location"
                placeholder="Location or Remote"
                className="w-full min-w-0 bg-transparent py-2 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none"
              />
            </label>

            <button
              type="submit"
              aria-label="Search jobs"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#585df2] text-white transition-colors hover:bg-[#494ee0]"
            >
              <Search aria-hidden="true" size={18} />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-zinc-500">Trending Position</span>
            {trends.map((trend) => (
              <a
                key={trend}
                href={`${searchAction}?${new URLSearchParams({ q: trend })}`}
                className="rounded-lg border border-white/10 bg-[#141417] px-3 py-1.5 text-zinc-300 transition-colors hover:bg-zinc-800"
              >
                {trend}
              </a>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------- globe + stats */}
        <section className="relative isolate overflow-hidden pt-24 pb-20 sm:pt-72 sm:pb-40">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
            style={{ width: GLOBE_WIDTH }}
          >
            <Image
              src={globeSrc}
              alt=""
              width={1440}
              height={1882}
              className={`block w-full max-w-none ${GLOBE_CROP}`}
            />
          </div>

          <div className="relative z-10">
            <h2 className="mx-auto max-w-[600px] px-5 text-center text-2xl font-medium tracking-tight text-zinc-100/90 sm:text-[34px]">
              Assisting over{" "}
              <span className="text-white">15,000 job seekers</span>{" "}
              {/* keeps the same two-line break as the design on desktop */}
              <span className="sm:block">find their dream positions.</span>
            </h2>

            <dl className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 px-5 sm:gap-5 lg:grid-cols-4">
              {stats.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="flex min-h-44 flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-[#08080a] to-[#1a1a1d] p-5 sm:min-h-52 sm:p-6"
                >
                  <Icon
                    aria-hidden="true"
                    size={20}
                    className="mb-auto text-zinc-300"
                  />
                  <dt className="order-2 mt-1 text-sm text-zinc-400">
                    {label}
                  </dt>
                  <dd className="order-1 mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
    </div>
  );
}
