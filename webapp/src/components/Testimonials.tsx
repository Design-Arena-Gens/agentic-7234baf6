const testimonials = [
  {
    quote:
      "My class writes their own adventures every Friday now. We print the TXT files and send them home in paper envelopes. Parents are obsessed.",
    name: "Janelle Ruiz",
    role: "3rd grade teacher, Austin",
  },
  {
    quote:
      "Our twins take turns choosing the villain motivation—it’s become a nightly ritual. The moral summaries make discussion time easy.",
    name: "Marcus & Alia Chen",
    role: "Parents of 6-year-old twins",
  },
  {
    quote:
      "I adapt StorySpark for therapy sessions. The step-based builder helps kids articulate their worries and turn them into brave moments.",
    name: "Priya Desai",
    role: "Child play therapist",
  },
];

export function Testimonials() {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row">
        <div className="md:w-1/3">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Built with community feedback at every chapter.
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            StorySpark is maintained by educators and indie developers who grew
            up loving bedtime storytelling. We keep the magic open-source so you
            can remix it however you like.
          </p>
        </div>
        <div className="grid flex-1 gap-6 sm:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200"
            >
              <p className="text-sm leading-relaxed text-slate-100">
                “{item.quote}”
              </p>
              <footer className="mt-6">
                <div className="text-sm font-semibold text-white">{item.name}</div>
                <div className="text-xs text-slate-400">{item.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
