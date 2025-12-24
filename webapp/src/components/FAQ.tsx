'use client';

import { useState } from "react";
import clsx from "clsx";

const questions = [
  {
    question: "Is StorySpark really free?",
    answer:
      "Yes. There are no premium tiers, limits, or surprise paywalls. The storytelling engine runs in your browser, and the codebase is MIT licensed for personal and classroom use.",
  },
  {
    question: "Do you store the stories I make?",
    answer:
      "Stories never leave your device unless you download or share them. We save a short history list in your browser so you can replay favorites—clear it anytime from your browser settings.",
  },
  {
    question: "Can I adapt this for my non-profit or product?",
    answer:
      "Absolutely. Clone the project, customize the tone presets, translate the UI, or integrate your own illustration pipeline. Please keep the StorySpark credit or link back to the project.",
  },
  {
    question: "How does the story generator work without paid APIs?",
    answer:
      "We use handcrafted narrative templates with procedural remixing for imagery, pacing, and morals. Every button press creates a new blend of descriptive language tuned to your inputs.",
  },
];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-950 pb-24 pt-10 text-white">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Questions families ask before they switch.
        </h2>
        <div className="mt-8 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/5">
          {questions.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-white">
                    {item.question}
                  </span>
                  <span
                    className={clsx(
                      "text-lg transition-transform",
                      isActive ? "rotate-45" : "",
                    )}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                {isActive && (
                  <p className="px-6 pb-6 text-sm text-slate-200/80">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
