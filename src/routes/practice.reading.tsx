import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Clock, X } from "lucide-react";
import { Logo } from "@/components/scorely/Logo";
import { btnClass, BtnLink } from "@/components/scorely/Btn";
import { readingPassage, readingQuestions } from "@/data/mock";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/practice/reading")({
  head: () => ({
    meta: [
      { title: "Reading test — Scorely" },
      { name: "description", content: "Computer-based IELTS Reading practice: The History of Glass." },
      { property: "og:title", content: "Reading test — Scorely" },
      { property: "og:description", content: "Computer-based IELTS Reading practice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReadingTest,
});

const DURATION = 20 * 60;
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

function ReadingTest() {
  const [left, setLeft] = useState(DURATION);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [current, setCurrent] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [submitted]);
  useEffect(() => { if (left === 0) setSubmitted(true); }, [left]);

  const set = (id: number, v: string) => setAnswers((a) => ({ ...a, [id]: v }));
  const answered = readingQuestions.filter((q) => (answers[q.id] ?? "").trim()).length;
  const correct = readingQuestions.filter((q) => (answers[q.id] ?? "").trim().toLowerCase() === q.answer.toLowerCase()).length;
  const goTo = (id: number) => { setCurrent(id); document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); };

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
        <div className="flex items-center gap-4">
          <Logo to="/dashboard" />
          <span className="hidden text-sm text-muted-foreground sm:block">Academic Reading · Passage 1</span>
        </div>
        <div className={cn("flex items-center gap-2 rounded-md px-3 py-1.5 font-mono text-sm font-semibold tabular-nums", left < 300 ? "bg-destructive/10 text-destructive" : "bg-muted")} aria-label="Time remaining">
          <Clock className="h-4 w-4" />{fmt(left)}
        </div>
        <Link to="/dashboard" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /><span className="hidden sm:inline">Exit</span></Link>
      </header>

      <div className="grid min-h-0 flex-1 md:grid-cols-2">
        <article className="overflow-y-auto border-b border-border bg-surface p-6 md:border-b-0 md:border-r md:p-10">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Reading Passage 1</p>
          <h1 className="mt-2 text-2xl font-semibold">{readingPassage.title}</h1>
          <div className="mt-6 max-w-prose space-y-4 leading-7 text-foreground/90">
            {readingPassage.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </article>

        <section className="overflow-y-auto p-6 md:p-10">
          {submitted && (
            <div className="mb-6 rounded-lg border border-border bg-accent p-4">
              <p className="font-semibold">{left === 0 ? "Time is up." : "Test submitted."} You scored {correct} / {readingQuestions.length}.</p>
              <p className="mt-1 text-sm text-muted-foreground">Correct answers are shown below each question.</p>
              <BtnLink to="/dashboard" variant="primary" className="mt-3 h-9">Back to dashboard</BtnLink>
            </div>
          )}
          <h2 className="font-semibold">Questions 1–3</h2>
          <p className="mt-1 text-sm text-muted-foreground">Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.</p>
          <div className="mt-4 space-y-5">
            {readingQuestions.filter((q) => q.type === "tfng").map((q) => (
              <fieldset key={q.id} id={`q-${q.id}`} onFocus={() => setCurrent(q.id)} className={cn("rounded-md p-3", current === q.id && "bg-surface")} disabled={submitted}>
                <legend className="sr-only">Question {q.id}</legend>
                <p className="text-sm"><span className="mr-2 font-semibold">{q.id}</span>{q.text}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(["TRUE", "FALSE", "NOT GIVEN"] as const).map((opt) => (
                    <label key={opt} className={cn("cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium", answers[q.id] === opt ? "border-primary bg-primary text-primary-foreground" : "border-input hover:bg-muted")}>
                      <input type="radio" name={`q${q.id}`} value={opt} checked={answers[q.id] === opt} onChange={() => set(q.id, opt)} className="sr-only" />
                      {opt}
                    </label>
                  ))}
                </div>
                {submitted && <Feedback ok={answers[q.id] === q.answer} answer={q.answer} />}
              </fieldset>
            ))}
          </div>
          <h2 className="mt-8 font-semibold">Questions 4–6</h2>
          <p className="mt-1 text-sm text-muted-foreground">Complete the sentences. Write ONE WORD ONLY from the passage.</p>
          <div className="mt-4 space-y-4">
            {readingQuestions.filter((q) => q.type === "gap").map((q) => (
              <div key={q.id} id={`q-${q.id}`} className={cn("rounded-md p-3", current === q.id && "bg-surface")}>
                <label className="text-sm" htmlFor={`in-${q.id}`}><span className="mr-2 font-semibold">{q.id}</span>{q.text}</label>
                <input id={`in-${q.id}`} value={answers[q.id] ?? ""} onFocus={() => setCurrent(q.id)} onChange={(e) => set(q.id, e.target.value)} disabled={submitted}
                  className="mt-2 block h-9 w-full max-w-xs rounded-md border border-input bg-background px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
                {submitted && <Feedback ok={(answers[q.id] ?? "").trim().toLowerCase() === q.answer} answer={q.answer} />}
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-background px-4 py-3">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="mr-2 hidden text-xs text-muted-foreground sm:inline">Part 1 · {answered} of {readingQuestions.length} answered</span>
          {readingQuestions.map((q) => (
            <button key={q.id} type="button" onClick={() => goTo(q.id)} aria-label={`Go to question ${q.id}`}
              className={cn("h-8 w-8 shrink-0 rounded text-xs font-semibold", current === q.id && "ring-2 ring-brand",
                (answers[q.id] ?? "").trim() ? "bg-primary text-primary-foreground" : "border border-input bg-background")}>
              {q.id}
            </button>
          ))}
        </div>
        <button type="button" disabled={submitted} onClick={() => setSubmitted(true)} className={btnClass("brand", "h-9 shrink-0")}>Submit</button>
      </footer>
    </div>
  );
}

function Feedback({ ok, answer }: { ok: boolean; answer: string }) {
  return <p className={cn("mt-2 text-xs font-medium", ok ? "text-success" : "text-destructive")}>{ok ? "Correct" : `Answer: ${answer}`}</p>;
}
