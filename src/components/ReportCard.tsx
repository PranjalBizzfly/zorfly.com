import { BarChart3, FileDown, Mail } from "lucide-react";
import "./report-card.css";

const BARS = [38, 56, 47, 72, 61, 84, 70];
const LINE = [30, 44, 41, 60, 55, 72, 66];
const LABELS = ["Test 1", "Test 2", "Test 3", "Test 4", "Test 5", "Test 6", "Test 7"];
const AREAS = [
  { k: "Spelling", v: 82 },
  { k: "Grammar", v: 68 },
  { k: "Formatting", v: 75 },
];

/** Reporting illustration for the home page: a real chart with gridlines, bars, a trend line and area breakdown. Sample data only. */
export function ReportCard() {
  const W = 420, H = 150, pad = 14;
  const bw = (W - pad * 2) / BARS.length;
  const x = (i: number) => pad + bw * i + bw / 2;
  const y = (v: number) => H - (v / 100) * (H - 12);
  const path = LINE.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");

  return (
    <figure className="rc" aria-label="Illustration of an assessment overview dashboard. Illustrative example, not real data.">
      <div className="rc-glow" aria-hidden="true" />
      <div className="rc-tilt">
        <div className="rc-plate" aria-hidden="true" />
        <div className="rc-card">
          <div className="rc-head">
            <span className="rc-title"><BarChart3 className="h-4 w-4" aria-hidden="true" /> Assessment Overview</span>
            <span className="rc-badge">Illustrative</span>
          </div>

          <div className="rc-chart" aria-hidden="true">
            <svg viewBox={`0 0 ${W} ${H + 22}`} role="presentation">
              <defs>
                <linearGradient id="rc-bar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--brand)" />
                  <stop offset="1" stopColor="var(--brand)" stopOpacity=".25" />
                </linearGradient>
                <linearGradient id="rc-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity=".35" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 25, 50, 75, 100].map((g) => (
                <line key={g} x1={pad} x2={W - pad} y1={y(g)} y2={y(g)} className="rc-grid" />
              ))}
              {BARS.map((v, i) => (
                <rect key={i} className="rc-bar" x={x(i) - bw * 0.28} width={bw * 0.56} y={y(v)} height={H - y(v)} rx="6" style={{ animationDelay: `${i * 70}ms` }} />
              ))}
              <path d={`${path} L${x(6)} ${H} L${x(0)} ${H} Z`} fill="url(#rc-area)" className="rc-areafill" />
              <path d={path} className="rc-line" pathLength={1} />
              {LINE.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r="3.5" className="rc-dot" style={{ animationDelay: `${600 + i * 70}ms` }} />
              ))}
              {LABELS.map((l, i) => (
                <text key={l} x={x(i)} y={H + 16} textAnchor="middle" className="rc-xl">{l}</text>
              ))}
            </svg>
          </div>

          <ul className="rc-areas">
            {AREAS.map((a) => (
              <li key={a.k}>
                <span>{a.k}</span>
                <span className="rc-meter"><i style={{ width: `${a.v}%` }} /></span>
              </li>
            ))}
          </ul>
          <p className="rc-cap">Illustrative example. No real data.</p>
        </div>

        <div className="rc-chip rc-chip-a"><Mail className="h-4 w-4" aria-hidden="true" /><span><b>Scheduled Report Email</b><em>Sent to reviewers</em></span></div>
        <div className="rc-chip rc-chip-b"><FileDown className="h-4 w-4" aria-hidden="true" /><span><b>Data Export</b><em>Ready to download</em></span></div>
      </div>
    </figure>
  );
}
