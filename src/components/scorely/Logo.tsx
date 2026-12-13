import { Link } from "@tanstack/react-router";
import logo from "@/assets/scorely-logo.png.asset.json";

export function Logo({ to = "/" }: { to?: "/" | "/dashboard" }) {
  return (
    <Link to={to} className="flex items-center gap-2">
      <img src={logo.url} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
      <span className="text-lg font-semibold tracking-tight text-foreground">Scorely</span>
    </Link>
  );
}
