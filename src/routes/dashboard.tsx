import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Flame, CalendarDays } from "lucide-react";
import { AppShell } from "@/components/scorely/AppShell";
import { BtnLink } from "@/components/scorely/Btn";
import { SkillIcon } from "@/components/scorely/SkillIcon";
import { ProgressChart } from "@/components/scorely/ProgressChart";
import { student, skillScores, overallBand, activity, mockTests, nextSteps } from "@/data/mock";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Scorely" },
      { name: "description", content: "Your estimated IELTS band, progress and next steps." },
      { property: "og:title", content: "Dashboard — Scorely" },
      { property: "og:description", content: "Your estimated IELTS band, progress and next steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const skillLinks = { Listening: "/practice", Reading: "/practice/reading", Writing: "/practice/writing", Speaking: "/practice" } as const;

function Dashboard() {
  const overall = overallBand(skillScores.map((s) => s.band));
  const gap = student.target - overall;
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Good morning, {student.first}</h1>
            <p className="mt-1 text-muted-foreground">You are {gap.toFixed(1)} bands from your target. Keep going.</p>
          </div>
          <div className="flex gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Flame className="h-4 w-4 text-warning" />{student.streak}-day streak</span>
            <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />Exam {student.examDate}</span>
          </div>
        </div>

        <section className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-[280px_1fr]">
          <div className="bg-background p-6">
            <p className="text-sm text-muted-foreground">Estimated overall band</p>
            <p className="mt-2 text-6xl font-semibold tracking-tight">{overall.toFixed(1)}</p>
            <div className="mt-4 h-1.5 rounded-full bg-muted">
              <div className="h-1.5 rounded-full bg-brand" style={{ width: `${(overall / 9) * 100}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Target {student.target} · based on 30 sessions</p>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
            {skillScores.map((s) => (
              <Link key={s.skill} to={skillLinks[s.skill]} className="group bg-background p-6 hover:bg-surface">
                <span className="flex items-center gap-2 text-sm text-muted-foreground"><SkillIcon skill={s.skill} />{s.skill}</span>
                <p className="mt-3 text-3xl font-semibold">{s.band.toFixed(1)}</p>
                <p className={`mt-1 text-xs ${s.change > 0 ? "text-success" : "text-muted-foreground"}`}>
                  {s.change > 0 ? `+${s.change} this month` : "No change"} · {s.tests} tests
                </p>
                <span className="mt-4 flex items-center gap-1 text-xs font-medium text-brand">Practise <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <section>
              <h2 className="text-lg font-semibold">Progress</h2>
              <p className="text-sm text-muted-foreground">Estimated overall band since September</p>
              <div className="mt-4 rounded-lg border border-border bg-background p-4"><ProgressChart target={student.target} /></div>
            </section>
            <section>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Recent activity</h2>
                <Link to="/practice" className="text-sm font-medium text-brand">View all</Link>
              </div>
              <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-background">
                {activity.map((a) => (
                  <li key={a.title} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-brand"><SkillIcon skill={a.skill} /></span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.when} · {a.detail}</p>
                    </div>
                    <span className="text-sm font-semibold">{a.result}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-10">
            <section>
              <h2 className="text-lg font-semibold">Recommended next</h2>
              <ol className="mt-4 space-y-4">
                {nextSteps.map((n, i) => (
                  <li key={n.title}>
                    <Link to={n.to} className="group flex gap-3">
                      <span className="mt-0.5 text-sm font-semibold text-brand">{i + 1}</span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1 text-sm font-medium group-hover:text-brand">{n.title}<ArrowUpRight className="h-3.5 w-3.5" /></span>
                        <span className="block text-sm text-muted-foreground">{n.reason}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <h2 className="text-lg font-semibold">Mock tests</h2>
              <ul className="mt-4 space-y-3">
                {mockTests.map((m) => (
                  <li key={m.id} className="rounded-lg border border-border bg-background p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{m.title}</p>
                        <p className="text-xs text-muted-foreground">{m.duration} · {m.sections} sections</p>
                      </div>
                      <span className={`shrink-0 rounded px-2 py-0.5 text-xs font-medium ${m.status === "New" ? "bg-accent text-brand" : "bg-muted text-warning"}`}>{m.status}</span>
                    </div>
                    <BtnLink to="/practice/reading" variant={m.status === "New" ? "outline" : "primary"} className="mt-3 h-8 w-full text-xs">
                      {m.status === "New" ? "Start test" : "Resume"}
                    </BtnLink>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
