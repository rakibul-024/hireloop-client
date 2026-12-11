import Image from "next/image"

/**
 * "Trusted by" strip — the brand logos already live in /public/logos, so this
 * section only arranges them. `unoptimized` matches the navbar: these are
 * static local PNGs and Next's image optimizer adds nothing for them.
 */
const companies = [
  { name: "Google", logo: "/logos/google.png" },
  { name: "Amazon", logo: "/logos/amazon.png" },
  { name: "Apple", logo: "/logos/apple.png" },
  { name: "Meta", logo: "/logos/meta.png" },
  { name: "Microsoft", logo: "/logos/microsoft.png" },
  { name: "Netflix", logo: "/logos/netflix.png" },
  { name: "Nvidia", logo: "/logos/nvidia.png" },
  { name: "Spotify", logo: "/logos/spotify.png" },
  { name: "Uber", logo: "/logos/uber.png" },
  { name: "Airbnb", logo: "/logos/airbnb.png" },
]

export function TrustedBy() {
  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="mx-auto max-w-6xl px-5 py-14 sm:py-16"
    >
      <h2
        id="trusted-by-heading"
        className="text-center font-mono text-[10px] tracking-widest text-zinc-500 uppercase"
      >
        Hiring teams from top companies find talent here
      </h2>

      <ul className="mt-8 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-5">
        {companies.map(({ name, logo }) => (
          <li key={name} className="flex items-center justify-center">
            <Image
              src={logo}
              alt={`${name} logo`}
              width={120}
              height={40}
              unoptimized
              className="h-7 w-auto object-contain opacity-55 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-8"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
