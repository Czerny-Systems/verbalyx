import type { ReactNode } from 'react';

/** Small inline SVG icon set — stroke icons in currentColor, no emoji. */
export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    home: <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />,
    path: <><circle cx="6" cy="19" r="2.4" /><circle cx="18" cy="5" r="2.4" /><path d="M6 16.5v-3a3 3 0 0 1 3-3h6a3 3 0 0 0 3-3" /></>,
    mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
    review: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z" /><path d="M4 19a2 2 0 0 1 2-2h13" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
    book: <path d="M5 3h14v18H5zM5 3v18M9 7h6" />,
    chat: <path d="M4 5h16v11H9l-5 4Z" />,
    trophy: <><path d="M7 4h10v5a5 5 0 0 1-10 0Z" /><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 14v4M8 21h8M12 18v3" /></>,
    flame: <path d="M12 3c1 4-4 5.5-4 10a4.5 4.5 0 0 0 9 0c0-2-1-3.5-2-5-.3 1.2-1 2-2 2.5C13.5 7.5 13 5 12 3Z" />,
    play: <path d="M7 4.5v15l13-7.5Z" />,
    sound: <><path d="M4 10v4h4l5 4V6l-5 4Z" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /></>,
    check: <path d="m4 12.5 5 5L20 6.5" />,
    x: <path d="M6 6l12 12M18 6 6 18" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></>,
    gear: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" /></>,
    chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
    note: <path d="M6 3h9l5 5v13H6Z" />,
    star: <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8Z" />,
    swords: <path d="M4 4l11 11M20 4 9 15M4 20l3-3M20 20l-3-3M14 4h6v6M10 4H4v6" />,
    script: <path d="M5 20c6-1 12-7 14-15-7 1-13 6-14 13Zm0 0c-1 1-2 1-2 1" />,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] ?? paths.star}
    </svg>
  );
}

export function ProgressRing({ value, size = 92, label, sub }: { value: number; size?: number; label: string; sub?: string }) {
  const r = (size - 14) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="ring-svg">
        <circle cx={size / 2} cy={size / 2} r={r} className="ring-track" />
        <circle cx={size / 2} cy={size / 2} r={r} className="ring-fill"
          strokeDasharray={c} strokeDashoffset={c * (1 - clamped)} />
      </svg>
      <div className="ring-center"><strong>{label}</strong>{sub && <span>{sub}</span>}</div>
    </div>
  );
}

export function BarChart({ data, labels, height = 140 }: { data: number[]; labels: string[]; height?: number }) {
  const max = Math.max(10, ...data);
  const w = 320; const barW = w / data.length;
  return (
    <svg viewBox={`0 0 ${w} ${height + 24}`} className="chart" role="img" aria-label="Weekly XP chart">
      {data.map((v, i) => {
        const h = Math.max(3, (v / max) * height);
        return (
          <g key={i}>
            <rect x={i * barW + 7} y={height - h} width={barW - 14} height={h} rx={6} className="chart-bar" />
            <text x={i * barW + barW / 2} y={height - h - 6} textAnchor="middle" className="chart-value">{v}</text>
            <text x={i * barW + barW / 2} y={height + 18} textAnchor="middle" className="chart-label">{labels[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function LineChart({ data, height = 120 }: { data: number[]; height?: number }) {
  const w = 320;
  const max = Math.max(100, ...data);
  const points = data.map((v, i) => `${(i / Math.max(1, data.length - 1)) * (w - 24) + 12},${height - (v / max) * (height - 18) - 4}`);
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="chart" role="img" aria-label="Accuracy trend chart">
      <polyline points={`12,${height} ${points.join(' ')} ${w - 12},${height}`} className="chart-area" />
      <polyline points={points.join(' ')} className="chart-line" />
      {points.map((p, i) => { const [x, y] = p.split(','); return <circle key={i} cx={x} cy={y} r={3.4} className="chart-dot" />; })}
    </svg>
  );
}

export function Heatmap({ activeDays, xpByDay }: { activeDays: string[]; xpByDay: Record<string, number> }) {
  const cells: { key: string; xp: number }[] = [];
  const today = new Date();
  for (let i = 69; i >= 0; i -= 1) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    cells.push({ key, xp: xpByDay[key] ?? (activeDays.includes(key) ? 10 : 0) });
  }
  return (
    <div className="heatmap" role="img" aria-label="Activity over the last ten weeks">
      {cells.map((c) => (
        <span key={c.key} title={`${c.xp} XP`}
          className={`heat-cell ${c.xp >= 80 ? 'heat-4' : c.xp >= 50 ? 'heat-3' : c.xp >= 20 ? 'heat-2' : c.xp > 0 ? 'heat-1' : ''}`} />
      ))}
    </div>
  );
}

export function SectionTitle({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-head">
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
      {children}
    </div>
  );
}
