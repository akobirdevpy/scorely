import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/scorely/Logo";
import { btnClass } from "@/components/scorely/Btn";

export const Route = createFileRoute("/signin")({
  head: () => ({
    meta: [
      { title: "Sign in — Scorely" },
      { name: "description", content: "Sign in to your Scorely account." },
      { property: "og:title", content: "Sign in — Scorely" },
      { property: "og:description", content: "Sign in to your Scorely account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-5">
      <div className="w-full max-w-sm">
        <Logo />
        <h1 className="mt-8 text-2xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Demo only — any details will take you to the dashboard.</p>
        <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); void navigate({ to: "/dashboard" }); }}>
          <label className="block text-sm font-medium">Email
            <input type="email" defaultValue="akobir@example.com" className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
          </label>
          <label className="block text-sm font-medium">Password
            <input type="password" defaultValue="demo1234" className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
          </label>
          <button type="submit" className={btnClass("primary", "w-full")}>Continue to dashboard</button>
        </form>
      </div>
    </div>
  );
}
