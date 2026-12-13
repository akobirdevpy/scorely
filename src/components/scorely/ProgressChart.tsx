import { progress } from "@/data/mock";

/** Simple SVG line chart of estimated overall band over time (bands 5–8). */
export function ProgressChart({ target }: { target: number }) {
  const w = 600, h = 180, pad = 24, min = 5, max = 8;
  const x = (i: number) => pad + (i * (w - pad * 2)) / Math.max(progress.length - 1, 1);
  const y = (b: number) => h - pad - ((b - min) / (max - min)) * (h - pad * 2);
  const pts = progress.map((p, i) => `${x(i)},${y(p.band)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label="Band score progress">
      {[5, 6, 7, 8].map((b) => (
        <g key={b}>
          <line x1={pad} x2={w - pad} y1={y(b)} y2={y(b)} className="stroke-border" strokeWidth={1} />
          <text x={2} y={y(b) + 4} className="fill-muted-foreground text-[10px]">{b}</text>
        </g>
      ))}
      <line x1={pad} x2={w - pad} y1={y(target)} y2={y(target)} className="stroke-brand" strokeDasharray="4 4" strokeWidth={1} />
      <text x={w - pad} y={y(target) - 6} textAnchor="end" className="fill-brand text-[10px] font-medium">Target {target}</text>
      <polyline points={pts} fill="none" className="stroke-primary" strokeWidth={2.5} strokeLinejoin="round" />
      {progress.map((p, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(p.band)} r={4} className="fill-background stroke-primary" strokeWidth={2} />
          <text x={x(i)} y={h - 4} textAnchor="middle" className="fill-muted-foreground text-[10px]">{p.label}</text>
        </g>
      ))}
    </svg>
  );
}
