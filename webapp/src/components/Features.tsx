import { BookOpenCheck, HeartHandshake, Rocket, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Rocket,
    title: "Stories in Seconds",
    description:
      "Our local story engine spins up multi-chapter adventures instantly—no waitlists, no paywalls, just pure imagination.",
  },
  {
    icon: BookOpenCheck,
    title: "Kid-Ready Narratives",
    description:
      "Every tale comes with a narrator voice, chapter structure, and bedtime-friendly pacing tailored to your tone selection.",
  },
  {
    icon: ShieldCheck,
    title: "Private by Design",
    description:
      "Stories are generated in your browser. Nothing is stored in the cloud unless you choose to download or share.",
  },
  {
    icon: HeartHandshake,
    title: "Community First",
    description:
      "Built on open tools so classrooms, therapists, and indie authors can adapt StorySpark for any audience.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="bg-slate-950 py-20 text-slate-100"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything families love about StoryHero—without the price tag.
          </h2>
          <p className="mt-4 text-base text-slate-300">
            StorySpark is a grassroots alternative built for households,
            teachers, and libraries. Generate unlimited tales, remix the script,
            and keep the magic forever.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl border border-white/5 bg-white/5 p-8 transition hover:border-white/15 hover:bg-white/10"
            >
              <feature.icon className="mb-4 h-10 w-10 text-indigo-300 group-hover:text-white" />
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
