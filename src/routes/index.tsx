import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { MarketingHeader } from "@/components/scorely/MarketingHeader";
import { BtnLink } from "@/components/scorely/Btn";
import { Logo } from "@/components/scorely/Logo";
import { SkillIcon } from "@/components/scorely/SkillIcon";
import { ProgressChart } from "@/components/scorely/ProgressChart";
import { skillScores, overallBand, student } from "@/data/mock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Scorely — Know your IELTS band before exam day" },
      { name: "description", content: "Computer-based IELTS practice for all four skills, with band estimates and a clear plan to reach your target." },
      { property: "og:title", content: "Scorely — Know your IELTS band before exam day" },
      { property: "og:description", content: "IELTS practice and assessment for Listening, Reading, Writing and Speaking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const skills = [
  { skill: "Listening" as const, text: "Four recorded sections with the real computer-based timing, from everyday conversations to academic lectures." },
  { skill: "Reading" as const, text: "Split-screen passages with every official question type: TFNG, matching headings, gap fill and more." },
  { skill: "Writing" as const, text: "A distraction-free editor for Task 1 and Task 2 with live word count and timed sessions." },
  { skill: "Speaking" as const, text: "Part 1, 2 and 3 prompts with cue cards and preparation timers that mirror the interview." },
];

function Index() {
  const overall = overallBand(skillScores.map((s) => s.band));
  return (
    <div className="min-h-screen bg-background">
      <MarketingHeader />
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-16 md:pt-24">
        <p className="text-sm font-medium text-brand">IELTS Academic & General Training</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-6xl">
          Know your band score before exam day.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Scorely gives you exam-accurate practice for all four IELTS skills, estimates your band after every session, and tells you exactly what to work on next.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <BtnLink to="/dashboard" variant="primary" className="h-11 px-5">Start practicing <ArrowRight className="h-4 w-4" /></BtnLink>
          <BtnLink to="/practice/reading" variant="outline" className="h-11 px-5">Try a Reading test</BtnLink>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="overflow-hidden rounded-lg border border-border bg-background shadow-sm">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="ml-3">scorely.app/dashboard</span>
            </div>
            <div className="grid gap-8 p-6 md:grid-cols-[220px_1fr] md:p-8">
              <div>
                <p className="text-sm text-muted-foreground">Estimated overall band</p>
                <p className="mt-1 text-6xl font-semibold tracking-tight text-foreground">{overall.toFixed(1)}</p>
                <p className="mt-1 text-sm text-muted-foreground">Target {student.target}</p>
                <dl className="mt-6 space-y-3">
                  {skillScores.map((s) => (
                    <div key={s.skill} className="flex items-center justify-between text-sm">
                      <dt className="flex items-center gap-2 text-muted-foreground"><SkillIcon skill={s.skill} />{s.skill}</dt>
                      <dd className="font-semibold">{s.band.toFixed(1)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium">Progress over the last 3 months</p>
                <ProgressChart target={student.target} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">All four skills, one place</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Every module follows the official test format, so practice feels like the real exam.</p>
        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.skill} className="border-t border-border pt-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-brand"><SkillIcon skill={s.skill} /></div>
              <h3 className="mt-4 text-lg font-semibold">{s.skill}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-semibold tracking-tight">How Scorely works</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              ["Take a diagnostic", "A short test across all four skills sets your starting band."],
              ["Practise with real formats", "Timed, computer-based sessions that match the IELTS interface."],
              ["Follow your plan", "See weak question types and get a focused next step every day."],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="text-sm text-primary-foreground/60">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-primary-foreground/70">{d}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-sm text-primary-foreground/80">
            {["Academic and General Training", "Band estimates after each session", "Works on desktop and mobile"].map((x) => (
              <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4" />{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p>© 2026 Scorely. IELTS is a registered trademark of its owners; Scorely is not affiliated.</p>
        </div>
      </footer>
    </div>
  );
}
