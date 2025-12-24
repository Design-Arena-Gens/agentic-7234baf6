import { Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 pb-24 pt-32 text-center text-white md:items-start md:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-sm font-medium text-slate-200">
          <Sparkles className="h-4 w-4" />
          100% free, unlimited bedtime adventures
        </span>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Craft magical AI stories where your child is the hero.
        </h1>
        <p className="max-w-2xl text-lg text-slate-200/80">
          StorySpark lets families dream up custom adventures powered by
          open-source storytelling magic. Name the hero, choose their friends,
          set the scene, and share an unforgettable tale in seconds.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#builder"
            className="rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Start free story builder
          </a>
          <a
            href="#features"
            className="text-base font-medium text-slate-200 underline-offset-4 hover:underline"
          >
            See how it works
          </a>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}
