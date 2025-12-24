import { FAQ } from "@/components/FAQ";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navigation } from "@/components/Navigation";
import { StoryBuilder } from "@/components/StoryBuilder";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navigation />
      <main>
        <HeroSection />
        <StoryBuilder />
        <Features />
        <Testimonials />
        <section className="bg-slate-950 py-24">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to swap subscriptions for imagination?
            </h2>
            <p className="text-base text-slate-300">
              StorySpark is community-maintained. Share it with parents, teachers,
              librarians, and the heroes in your life. Your next bedtime tradition
              is one click away.
            </p>
            <a
              href="#builder"
              className="rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Launch the free story builder
            </a>
          </div>
        </section>
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
