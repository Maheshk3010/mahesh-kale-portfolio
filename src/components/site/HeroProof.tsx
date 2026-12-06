import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import heroChart from "@/content/heroChart.json";
import { profile } from "@/content";
import { motionEase } from "@/lib/motion";

const W = 420;
const H = 170;
const PAD = { l: 8, r: 46, t: 18, b: 26 };

/** Real GNPA series from the Loan MIS project, drawn once on load. */
function GnpaChart() {
  const reduced = useReducedMotion();
  const pts = heroChart.points;
  const max = Math.max(...pts.map((p) => p.gnpaPct));
  const x = (i: number) => PAD.l + (i * (W - PAD.l - PAD.r)) / (pts.length - 1);
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
  const line = pts
    .map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.gnpaPct).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${x(pts.length - 1).toFixed(1)} ${H - PAD.b} L${x(0).toFixed(1)} ${H - PAD.b} Z`;
  const last = pts[pts.length - 1];
  const junIdx = pts.findIndex((p) => p.month === "2025-06");
  const label = (m: string) =>
    new Date(`${m}-01T00:00:00`).toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
  const desc = `GNPA rises from ${pts[0].gnpaPct}% in ${label(pts[0].month)} to ${last.gnpaPct}% in ${label(last.month)}${junIdx >= 0 ? `, ${pts[junIdx].gnpaPct}% in ${label(pts[junIdx].month)}` : ""}.`;

  return (
    <figure className="min-w-0">
      <figcaption className="flex items-baseline justify-between gap-3">
        <span className="label-mono text-muted-foreground">{heroChart.title}</span>
        <span className="font-display text-2xl font-bold text-foreground">{last.gnpaPct}%</span>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full" role="img" aria-label={desc}>
        <defs>
          <linearGradient id="gnpa-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={PAD.l}
            x2={W - PAD.r}
            y1={PAD.t + f * (H - PAD.t - PAD.b)}
            y2={PAD.t + f * (H - PAD.t - PAD.b)}
            stroke="currentColor"
            strokeOpacity="0.08"
          />
        ))}
        <line
          x1={PAD.l}
          x2={W - PAD.r}
          y1={H - PAD.b}
          y2={H - PAD.b}
          stroke="currentColor"
          strokeOpacity="0.25"
        />
        <motion.path
          d={area}
          fill="url(#gnpa-area)"
          initial={{ opacity: reduced ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: reduced ? 0 : 1.4 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: reduced ? 0 : 0.35, ease: motionEase }}
        />
        {junIdx >= 0 && (
          <motion.g
            initial={{ opacity: reduced ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduced ? 0 : 1.6 }}
          >
            <line
              x1={x(junIdx)}
              x2={x(junIdx)}
              y1={PAD.t}
              y2={H - PAD.b}
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeDasharray="3 4"
            />
            <text
              x={x(junIdx) - 4}
              y={PAD.t + 6}
              textAnchor="end"
              className="fill-muted-foreground text-[10px]"
            >
              last new loans
            </text>
          </motion.g>
        )}
        <motion.circle
          cx={x(pts.length - 1)}
          cy={y(last.gnpaPct)}
          r="4"
          fill="var(--primary)"
          initial={{ scale: reduced ? 1 : 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: reduced ? 0 : 1.9 }}
        />
        <text x={PAD.l} y={H - 8} className="fill-muted-foreground text-[11px]">
          {label(pts[0].month)}
        </text>
        <text
          x={W - PAD.r}
          y={H - 8}
          textAnchor="end"
          className="fill-muted-foreground text-[11px]"
        >
          {label(last.month)}
        </text>
      </svg>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">
        From the{" "}
        <Link
          to="/projects/$slug"
          params={{ slug: heroChart.project }}
          className="text-primary underline underline-offset-4"
        >
          {heroChart.note}
        </Link>
        . Part of the rise comes from a shrinking book, as the case study explains.
      </p>
    </figure>
  );
}

export function HeroProof() {
  return (
    <div className="grid gap-6">
      <GnpaChart />
      <ul className="grid gap-px border border-border bg-border">
        {profile.proofPoints.map((p) => (
          <li key={p.label} className="flex items-baseline gap-4 bg-background px-4 py-3">
            <span className="w-28 shrink-0 whitespace-nowrap font-display text-2xl font-bold text-foreground">
              {p.value}
            </span>
            <span className="text-sm leading-5 text-muted-foreground">{p.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
