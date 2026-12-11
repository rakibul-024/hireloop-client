/**
 * FAQ — answers the four questions that stop people at the sign-up button.
 * Uses native <details>/<summary>: keyboard accessible and zero client JS.
 */
const faqs: { question: string; answer: string }[] = [
  {
    question: "Is HireLoop free for job seekers?",
    answer:
      "Yes. Creating a profile, getting matched, applying and tracking applications is completely free — forever. We only charge companies to post roles and message candidates.",
  },
  {
    question: "How do I sign up as a recruiter instead?",
    answer:
      "On the sign-up page choose “Recruiter” under “I am a…”. Your account then gets the hiring dashboard: post roles, review matched candidates and manage applications in one place.",
  },
  {
    question: "How does the match score work?",
    answer:
      "Every skill, preference and experience on your profile is compared against each listing's requirements. Roles are ranked by that score, so the closest fits always appear first.",
  },
  {
    question: "Can companies post jobs without verification?",
    answer:
      "No. Every hiring company is reviewed before its first listing goes live, which keeps ghost jobs and expired postings off the board.",
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-3xl px-5 py-16 sm:py-24"
    >
      <div className="text-center">
        <p className="font-mono text-[10px] tracking-widest text-[#6065f3] uppercase">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[34px]"
        >
          Questions, answered
        </h2>
      </div>

      <div className="mt-9 space-y-3 sm:mt-12 sm:space-y-4">
        {faqs.map(({ question, answer }) => (
          <details
            key={question}
            className="group rounded-xl border border-white/10 bg-[#111114] px-5 py-4 open:border-violet-500/30 sm:px-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-zinc-100 sm:text-[15px] [&::-webkit-details-marker]:hidden">
              {question}
              <span
                aria-hidden="true"
                className="grid size-6 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
