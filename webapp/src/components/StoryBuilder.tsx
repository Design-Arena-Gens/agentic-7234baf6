'use client';

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import {
  generateStory,
  type GeneratedStory,
  type StoryIdea,
  type StoryLength,
  type StoryTone,
} from "@/lib/storyGenerator";
import {
  BookMarked,
  Clipboard,
  Download,
  History,
  LoaderCircle,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";

type Step = 0 | 1 | 2;

type StorySnapshot = {
  id: string;
  createdAt: string;
  idea: StoryIdea;
  story: GeneratedStory;
};

const traitOptions = [
  "Brave",
  "Curious",
  "Kind",
  "Inventive",
  "Funny",
  "Determined",
  "Compassionate",
];

const companionTypes = ["Robot", "Dragon", "Best Friend", "Sibling", "Pet"];

const villainMotivations = [
  "jealousy",
  "loneliness",
  "a misunderstood prophecy",
  "a forgotten promise",
  "a lost treasure",
];

const defaultIdea: StoryIdea = {
  heroName: "Avery",
  heroAge: "8",
  heroTraits: ["Curious", "Brave"],
  companionName: "Nova",
  companionType: "Dragon",
  villainName: "The Gloom Collector",
  villainMotivation: "jealousy",
  setting: "Skygarden City",
  goal: "bringing light back to the floating neighborhoods",
  lesson: "kindness is a strength you can lend to anyone",
  tone: "Whimsical",
  length: "Standard",
};

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}

export function StoryBuilder() {
  const [step, setStep] = useState<Step>(0);
  const [idea, setIdea] = useState<StoryIdea>(defaultIdea);
  const [generated, setGenerated] = useState<GeneratedStory | null>(null);
  const [history, setHistory] = useState<StorySnapshot[]>(() => {
    if (typeof window === "undefined") return [];
    const raw = window.localStorage.getItem("storyspark-history");
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw) as StorySnapshot[];
      return parsed.slice(0, 10);
    } catch (error) {
      console.warn("Failed to parse StorySpark history", error);
      return [];
    }
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("storyspark-history", JSON.stringify(history));
  }, [history]);

  const stepLabels = useMemo(
    () => [
      { title: "Hero Setup", description: "Who stars in your adventure?" },
      { title: "The Challenge", description: "What are they up against?" },
      { title: "Tone & Length", description: "How should it feel?" },
    ],
    [],
  );

  const handleToggleTrait = (trait: string) => {
    setIdea((prev) => {
      const exists = prev.heroTraits.includes(trait);
      const heroTraits = exists
        ? prev.heroTraits.filter((t) => t !== trait)
        : [...prev.heroTraits, trait];
      return { ...prev, heroTraits };
    });
  };

  const handleUpdate = <K extends keyof StoryIdea>(key: K, value: StoryIdea[K]) => {
    setIdea((prev) => ({ ...prev, [key]: value }));
  };

  const handleTextChange =
    <K extends keyof StoryIdea>(key: K) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      handleUpdate(key, event.target.value as StoryIdea[K]);
    };

  const handleSelectChange =
    <K extends keyof StoryIdea>(key: K) =>
    (event: ChangeEvent<HTMLSelectElement>) => {
      handleUpdate(key, event.target.value as StoryIdea[K]);
    };

  const handleGenerate = () => {
    if (!idea.heroName.trim() || !idea.setting.trim() || !idea.goal.trim()) {
      setMessage("Please complete the highlighted fields before generating.");
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      const story = generateStory(idea);
      setGenerated(story);

      setHistory((prev) => [
        { id: createId(), createdAt: new Date().toISOString(), idea, story },
        ...prev,
      ].slice(0, 10));

      setMessage("✨ Story created! Scroll down to read it.");
      setIsGenerating(false);
    }, 300);
  };

  const handleReset = () => {
    setIdea(defaultIdea);
    setGenerated(null);
    setStep(0);
    setMessage("");
  };

  const handleCopy = async () => {
    if (!generated) return;
    const content = [
      `${generated.title}`,
      generated.subtitle,
      "",
      `Narrator voice: ${generated.narratorVoice}`,
      `Estimated reading time: ${generated.readingTime}`,
      "",
      ...generated.chapters.flatMap((chapter) => [`${chapter.heading}`, chapter.text, ""]),
      `Moral: ${generated.moral}`,
      "",
      "Scene illustration prompts:",
      ...generated.scenePrompts.map((prompt, index) => `${index + 1}. ${prompt}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(content);
      setMessage("Story copied to clipboard. Share the magic!");
    } catch (error) {
      console.error("Clipboard copy failed", error);
      setMessage("We couldn't access the clipboard. Try downloading instead!");
    }
  };

  const handleDownload = () => {
    if (!generated) return;
    const text = [
      `${generated.title}\n${generated.subtitle}\n`,
      `Narrator voice: ${generated.narratorVoice}`,
      `Reading time: ${generated.readingTime}`,
      "",
      ...generated.chapters.map(
        (chapter) => `${chapter.heading}\n${chapter.text}\n`,
      ),
      `Moral: ${generated.moral}`,
      "",
      "Scene illustration prompts:",
      ...generated.scenePrompts.map((prompt, index) => `${index + 1}. ${prompt}`),
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${generated.title.replace(/\s+/g, "-").toLowerCase()}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage("Download started. Happy reading!");
  };

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">
                Hero name
              </label>
              <input
                value={idea.heroName}
                onChange={handleTextChange("heroName")}
                placeholder="Elliot"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">Age</label>
              <input
                value={idea.heroAge}
                onChange={handleTextChange("heroAge")}
                placeholder="7"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-200">
                Hero traits
              </label>
              <div className="flex flex-wrap gap-2">
                {traitOptions.map((trait) => {
                  const active = idea.heroTraits.includes(trait);
                  return (
                    <button
                      key={trait}
                      type="button"
                      onClick={() => handleToggleTrait(trait)}
                      className={clsx(
                        "rounded-full border px-4 py-2 text-sm transition",
                        active
                          ? "border-indigo-300 bg-indigo-400/20 text-white"
                          : "border-white/10 bg-white/5 text-slate-200 hover:border-indigo-200/60 hover:text-white",
                      )}
                    >
                      {trait}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">
                Companion name
              </label>
              <input
                value={idea.companionName}
                onChange={handleTextChange("companionName")}
                placeholder="Milo"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">
                Companion type
              </label>
              <select
                value={idea.companionType}
                onChange={handleSelectChange("companionType")}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-indigo-300 focus:outline-none"
              >
                {companionTypes.map((type) => (
                  <option key={type} value={type} className="bg-slate-900">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">
                Villain name
              </label>
              <input
                value={idea.villainName}
                onChange={handleTextChange("villainName")}
                placeholder="Captain Midnight"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">
                Why is the villain causing trouble?
              </label>
              <select
                value={idea.villainMotivation}
                onChange={handleSelectChange("villainMotivation")}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-indigo-300 focus:outline-none"
              >
                {villainMotivations.map((motivation) => (
                  <option key={motivation} value={motivation} className="bg-slate-900">
                    {motivation}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-200">
                Setting
              </label>
              <input
                value={idea.setting}
                onChange={handleTextChange("setting")}
                placeholder="The shimmering Forest of Echo Pines"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-200">
                The big goal
              </label>
              <textarea
                value={idea.goal}
                onChange={handleTextChange("goal")}
                rows={3}
                placeholder="Restoring laughter to the town of Maple Harbor"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-200">
                Lesson learned
              </label>
              <textarea
                value={idea.lesson}
                onChange={handleTextChange("lesson")}
                rows={3}
                placeholder="Teamwork grows when everyone shares their light"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none"
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-200">
                Story tone
              </label>
              <div className="grid gap-3">
                {(["Whimsical", "Adventurous", "Cozy", "Epic"] satisfies StoryTone[]).map(
                  (tone) => {
                    const active = idea.tone === tone;
                    return (
                      <button
                        key={tone}
                        type="button"
                        onClick={() => handleUpdate("tone", tone)}
                        className={clsx(
                          "rounded-2xl border px-4 py-3 text-left transition",
                          active
                            ? "border-indigo-300 bg-indigo-400/20 text-white"
                            : "border-white/10 bg-white/5 text-slate-200 hover:border-indigo-200/60 hover:text-white",
                        )}
                      >
                        <span className="block text-sm font-semibold">{tone}</span>
                        <span className="text-xs text-slate-300">
                          {tone === "Whimsical" && "Playful imagery, silly twists"}
                          {tone === "Adventurous" && "High-energy pacing, daring moves"}
                          {tone === "Cozy" && "Bedtime calm, gentle reassurance"}
                          {tone === "Epic" && "Grand stakes, legendary narration"}
                        </span>
                      </button>
                    );
                  },
                )}
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-200">
                Story length
              </label>
              <div className="grid gap-3">
                {(["Short", "Standard", "Long"] satisfies StoryLength[]).map(
                  (length) => {
                    const active = idea.length === length;
                    return (
                      <button
                        key={length}
                        type="button"
                        onClick={() => handleUpdate("length", length)}
                        className={clsx(
                          "rounded-2xl border px-4 py-3 text-left transition",
                          active
                            ? "border-indigo-300 bg-indigo-400/20 text-white"
                            : "border-white/10 bg-white/5 text-slate-200 hover:border-indigo-200/60 hover:text-white",
                        )}
                      >
                        <span className="block text-sm font-semibold">{length}</span>
                        <span className="text-xs text-slate-300">
                          {length === "Short" && "3 chapters, perfect for quick nights"}
                          {length === "Standard" && "4 chapters, classic bedtime length"}
                          {length === "Long" && "5 chapters, for epic sleepovers"}
                        </span>
                      </button>
                    );
                  },
                )}
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-200">
                Quick preview blurb
              </label>
              <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                {idea.heroName} and {idea.companionName} must {idea.goal.toLowerCase()} before{" "}
                {idea.villainName} uses {idea.villainMotivation} to stop them. Along the way they learn that{" "}
                {idea.lesson.toLowerCase()}.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="builder"
      className="relative -mt-32 bg-slate-950 pb-24 pt-40 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 p-8 shadow-2xl shadow-indigo-900/20 md:p-12">
          <div className="flex flex-col gap-8 lg:flex-row">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-indigo-200">
                <Sparkles className="h-4 w-4" />
                Step {step + 1} of 3
              </div>
              <h2 className="mt-2 text-3xl font-semibold leading-tight">
                {stepLabels[step].title}
              </h2>
              <p className="mt-1 text-sm text-slate-300">{stepLabels[step].description}</p>
              <div className="mt-6 flex items-center gap-2">
                {stepLabels.map((meta, index) => (
                  <button
                    key={meta.title}
                    type="button"
                    onClick={() => setStep(index as Step)}
                    className={clsx(
                      "h-2 flex-1 rounded-full transition",
                      index === step ? "bg-indigo-300" : "bg-white/10 hover:bg-white/20",
                    )}
                    aria-label={`Go to step ${index + 1}`}
                  />
                ))}
              </div>
              <div className="mt-8 space-y-6">{renderStepContent()}</div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {step > 0 && (
                  <button
                    onClick={() => setStep((prev) => (prev - 1) as Step)}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/30"
                  >
                    Back
                  </button>
                )}
                {step < 2 && (
                  <button
                    onClick={() => setStep((prev) => (prev + 1) as Step)}
                    className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    Continue
                  </button>
                )}
                {step === 2 && (
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-indigo-300 disabled:opacity-70"
                  >
                    {isGenerating ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Crafting story...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Generate story
                      </>
                    )}
                  </button>
                )}
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:text-white"
                >
                  <RefreshCcw className="h-3 w-3" />
                  Start over
                </button>
              </div>
              {message && (
                <p className="mt-6 rounded-2xl border border-indigo-400/40 bg-indigo-500/10 px-4 py-3 text-sm text-indigo-100">
                  {message}
                </p>
              )}
            </div>

            <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 p-6">
              {!generated ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-slate-200">
                  <BookMarked className="h-12 w-12 text-indigo-200" />
                  <p className="text-sm">
                    Build your hero, then we&apos;ll craft a custom multi-chapter bedtime story right here.
                    You&apos;ll get narration notes, moral takeaway, and illustration prompts.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                    <p className="text-xs uppercase tracking-wide text-indigo-200">
                      Ready to share
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {generated.title}
                    </h3>
                    <p className="text-sm text-slate-200/80">{generated.subtitle}</p>
                    <div className="mt-4 grid gap-3 text-xs text-slate-300">
                      <div>
                        <span className="font-semibold text-slate-100">Narrator:</span>{" "}
                        {generated.narratorVoice}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-100">Reading time:</span>{" "}
                        {generated.readingTime}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-100">Moral:</span>{" "}
                        {generated.moral}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {generated.chapters.map((chapter) => (
                      <article
                        key={chapter.heading}
                        className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                      >
                        <h4 className="text-sm font-semibold text-white">
                          {chapter.heading}
                        </h4>
                        <p className="mt-2 text-sm text-slate-200/80">{chapter.text}</p>
                      </article>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                    <h4 className="text-sm font-semibold text-white">
                      Scene prompts for illustrations
                    </h4>
                    <ul className="mt-2 space-y-1 text-sm text-slate-200/80">
                      {generated.scenePrompts.map((prompt, index) => (
                        <li key={prompt}>
                          <span className="text-indigo-200">{index + 1}.</span> {prompt}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-indigo-200 hover:bg-indigo-400/20"
                    >
                      <Clipboard className="h-4 w-4" />
                      Copy story
                    </button>
                    <button
                      onClick={handleDownload}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-indigo-200 hover:bg-indigo-400/20"
                    >
                      <Download className="h-4 w-4" />
                      Download .txt
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {history.length > 0 && (
          <div className="mt-16">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-200">
              <History className="h-4 w-4 text-indigo-200" />
              Recent story sparks
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {history.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => {
                    setIdea(entry.idea);
                    setGenerated(entry.story);
                    setStep(2);
                    setMessage("Loaded a saved story. Feel free to remix!");
                  }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-400/20"
                >
                  <p className="text-xs uppercase tracking-wide text-indigo-200">
                    {new Date(entry.createdAt).toLocaleString()}
                  </p>
                  <h4 className="mt-2 text-sm font-semibold text-white">
                    {entry.story.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-200/70">
                    {entry.idea.heroName} & {entry.idea.companionName} in {entry.idea.setting}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
