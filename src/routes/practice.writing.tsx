import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/scorely/AppShell";
import { btnClass } from "@/components/scorely/Btn";
import { writingTasks, countWords } from "@/data/mock";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/practice/writing")({
  head: () => ({
    meta: [
      { title: "Writing practice — Scorely" },
      { name: "description", content: "IELTS Writing Task 1 and Task 2 workspace with live word count." },
      { property: "og:title", content: "Writing practice — Scorely" },
      { property: "og:description", content: "IELTS Writing Task 1 and Task 2 workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Writing,
});

type TaskKey = keyof typeof writingTasks;

function Writing() {
  const [task, setTask] = useState<TaskKey>("task2");
  const [texts, setTexts] = useState<Record<TaskKey, string>>({ task1: "", task2: "" });
  const t = writingTasks[task];
  const words = countWords(texts[task]);
  const enough = words >= t.minWords;

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-5 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Writing practice</h1>
            <p className="text-sm text-muted-foreground">Academic Writing · {t.minutes} minutes recommended</p>
          </div>
          <div role="tablist" className="inline-flex rounded-md border border-border bg-background p-1">
            {(Object.keys(writingTasks) as TaskKey[]).map((k) => (
              <button key={k} role="tab" aria-selected={task === k} type="button" onClick={() => setTask(k)}
                className={cn("rounded px-4 py-1.5 text-sm font-medium", task === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
                {writingTasks[k].label}
              </button>
            ))}
          </div>
        </div>

        <section className="mt-6 border-l-2 border-brand bg-background p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{t.label} prompt</p>
          <p className="mt-2 leading-7">{t.prompt}</p>
          <p className="mt-3 text-sm text-muted-foreground">Write at least {t.minWords} words.</p>
        </section>

        <textarea
          aria-label="Your response"
          value={texts[task]}
          onChange={(e) => setTexts((s) => ({ ...s, [task]: e.target.value }))}
          placeholder="Start writing your response here…"
          spellCheck={false}
          className="mt-6 block min-h-[420px] w-full resize-y rounded-lg border border-input bg-background p-5 text-base leading-7 outline-hidden focus:ring-2 focus:ring-ring"
        />

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm">
            <span className={cn("font-semibold tabular-nums", enough ? "text-success" : "text-foreground")} data-testid="word-count">{words}</span>
            <span className="text-muted-foreground"> / {t.minWords} words {enough ? "· minimum reached" : ""}</span>
          </p>
          <button type="button" disabled={words === 0} className={btnClass("primary")}
            onClick={() => toast.success(`${t.label} submitted (${words} words). Feedback will appear here once assessment is available.`)}>
            Submit {t.label}
          </button>
        </div>
      </div>
    </AppShell>
  );
}
