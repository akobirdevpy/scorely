import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { BtnLink } from "./Btn";

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="/#features" className="hover:text-foreground">Features</a>
          <Link to="/practice" className="hover:text-foreground">Practice</Link>
          <a href="/#about" className="hover:text-foreground">About</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/signin" className="hidden px-3 text-sm font-medium sm:block">Sign in</Link>
          <BtnLink to="/dashboard" variant="primary" className="h-9">Start practicing</BtnLink>
        </div>
      </div>
    </header>
  );
}
