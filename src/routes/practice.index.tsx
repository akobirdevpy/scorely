import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { AppShell } from "@/components/scorely/AppShell";
import { BtnLink, btnClass } from "@/components/scorely/Btn";
import { SkillIcon } from "@/components/scorely/SkillIcon";
import { practiceSets, type Level } from "@/data/mock";

export const Route = createFileRoute("/practice/")({
  head: () => ({
    meta: [
      { title: "Practice — Scorely" },
      { name: "description", content: "IELTS Listening, Reading, Writing, Speaking practice and full mock tests." },
      { property: "og:title", content: "Practice — Scorely" },
      { property: "og:description", content: "IELTS practice materials for all four skills." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Practice,
});

const sections = [
  { key: "Listening", desc: "Recorded conversations and lectures across all four sections." },
  { key: "Reading", desc: "Academic passages with official question types." },
  { key: "Writing", desc: "Task 1 reports and Task 2 essays in a timed editor." },
  { key: "Speaking", desc: "Interview prompts for Parts 1, 2 and 3." },
  { key: "Mock", desc: "Full-length timed tests that combine all four skills." },
] as const;

const levelStyle: Record<Level, string> = {
  Beginner: "text-success", Intermediate: "text-brand", Advanced: "text-foreground",
};

function Practice() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Practice library</h1>
        <p className="mt-1 text-muted-foreground">Choose a skill and difficulty. Every session updates your band estimate.</p>
        <nav className="mt-6 flex gap-2 overflow-x-auto">
          {sections.map((s) => (
            <a key={s.key} href={`#${s.key}`} className="shrink-0 rounded-md border border-border bg-background px-3 py-1.5 text-sm hover:bg-muted">
              {s.key === "Mock" ? "Mock tests" : s.key}
            </a>
          ))}
        </nav>
        <div className="mt-6 space-y-12">
          {sections.map((s) => (
            <section key={s.key} id={s.key} className="scroll-mt-24">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-brand"><SkillIcon skill={s.key} /></span>
                <div>
                  <h2 className="font-semibold">{s.key === "Mock" ? "Full mock tests" : s.key}</h2>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </div>
              <ul className="divide-y divide-border">
                {practiceSets[s.key].map((p) => (
                  <li key={p.title} className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_120px_140px] sm:items-center">
                    <div className="min-w-0">
                      <p className="font-medium">{p.title}</p>
                      <p className="text-sm text-muted-foreground">{p.desc} · {p.meta}</p>
                    </div>
                    <span className={`text-sm font-medium ${levelStyle[p.level]}`}>{p.level}</span>
                    {p.to ? (
                      <BtnLink to={p.to} variant="primary" className="h-9">Start</BtnLink>
                    ) : (
                      <button type="button" className={btnClass("outline", "h-9")} onClick={() => toast("This set is coming soon in the prototype.")}>
                        {s.key === "Mock" ? "Start mock" : "Start"}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
