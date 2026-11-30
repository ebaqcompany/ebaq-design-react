import { useEffect, useRef, useState } from "react";
import chart from "../data/brandIdentityCostChart.json";

// Interactive "Brand identity design cost" chart for /blog/brand-identity-cost.
// Layout comes from tools/article-graphics/brand-identity-cost/gen-chart.mjs. The SVG is self-contained
// (title, legend, logo) so Download PNG and Download SVG export exactly what the reader sees.

type Point = (typeof chart.points)[number];
export const CHART_ID = "brand-identity-cost-chart";
const GROUPS = [
  { id: "junior", name: "Junior to mid designer", fill: "#E9B44A", stroke: "#E9B44A" },
  { id: "senior", name: "Senior designer", fill: "#00AFEC", stroke: "#00AFEC" },
  { id: "small", name: "Small design studio", fill: "#6CB181", stroke: "#6CB181" },
  { id: "established", name: "Established design studio", fill: "#CCEFFC", stroke: "#000000" },
  { id: "agency", name: "Big agency", fill: "#000000", stroke: "#000000" },
] as const;
const groupOf = (id: string) => GROUPS.find((g) => g.id === id) ?? GROUPS[0];
const FONT = "Roboto, Helvetica, Arial, sans-serif";
const MARK = "M53.45 43.07a7.33 7.33 0 1 1-10.36 0 7.33 7.33 0 0 1 10.36 0Zm46.61 57a58.61 58.61 0 1 1 0-82.89 58.61 58.61 0 0 1 0 82.89ZM84.56 84.53 74.19 74.16a7.33 7.33 0 0 1-10.36 0L58.65 69l9.07-9.07a16.49 16.49 0 0 0 0-23.32l-7.78-7.78a16.49 16.49 0 0 0-23.32 0l-7.770 7.78a16.47 16.47 0 0 0 0 23.32l28.5 28.5a16.49 16.49 0 0 0 23.32 0ZM89.74 69l-5.18-5.2L76.35 72l10.37 10.37 3-3a7.35 7.35 0 0 0 .02-10.37Z";

function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function serialize(svg: SVGSVGElement) {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(chart.width)); clone.setAttribute("height", String(chart.height));
  clone.querySelectorAll("[data-ui]").forEach((n) => n.remove());
  return new XMLSerializer().serializeToString(clone);
}

export function BrandCostChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState<Point | null>(null);
  const [focusGroup, setFocusGroup] = useState<string | null>(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e: MouseEvent) => { if (!menuRef.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);
  const saveSvg = () => { if (svgRef.current) download("brand-identity-design-cost.svg", new Blob([serialize(svgRef.current)], { type: "image/svg+xml" })); setOpen(false); };
  const savePng = () => {
    if (!svgRef.current) return;
    const img = new Image(); const scale = 2;
    img.onload = () => {
      const c = document.createElement("canvas"); c.width = chart.width * scale; c.height = chart.height * scale;
      const ctx = c.getContext("2d"); if (!ctx) return;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((b) => b && download("brand-identity-design-cost.png", b), "image/png");
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialize(svgRef.current))}`;
    setOpen(false);
  };
  const copyLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}#${CHART_ID}`;
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.prompt("Copy this link", link); }
    setOpen(false);
  };
  const p = chart.plot;
  const dim = (g: string) => (focusGroup && focusGroup !== g ? 0.18 : 1);
  const tip = hover ? { left: `${(hover.x / chart.width) * 100}%`, top: `${(hover.y / chart.height) * 100}%`, right: hover.x > chart.width * 0.62 } : null;
  return (
    <figure id={CHART_ID} className="not-prose relative my-10 w-full scroll-mt-28 border border-black bg-white">
      <div ref={menuRef} className="absolute z-20" style={{ left: `${(858 / chart.width) * 100}%`, top: `${(28 / chart.height) * 100}%`, width: `${(54 / chart.width) * 100}%` }}>
        <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label="Download or share this chart" onClick={() => setOpen((v) => !v)} className="group grid aspect-square w-full place-items-center rounded-full hover:bg-white focus-visible:bg-white">
          <svg viewBox="0 0 24 24" className="hidden w-3/4 group-hover:block group-focus-visible:block" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 17v3h16v-3" /></svg>
        </button>
        {open && (
          <div role="menu" className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-black bg-white py-1 text-base shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
            <button role="menuitem" type="button" onClick={savePng} className="block w-full px-5 py-2.5 text-left hover:bg-[#CCEFFC]">Download PNG</button>
            <button role="menuitem" type="button" onClick={saveSvg} className="block w-full px-5 py-2.5 text-left hover:bg-[#CCEFFC]">Download SVG</button>
            <button role="menuitem" type="button" onClick={copyLink} className="block w-full px-5 py-2.5 text-left hover:bg-[#CCEFFC]">Copy link</button>
          </div>
        )}
        {copied && <p role="status" className="absolute right-0 mt-2 whitespace-nowrap bg-black px-3 py-1.5 text-sm text-white">Link copied</p>}
      </div>
      <svg ref={svgRef} viewBox={`0 0 ${chart.width} ${chart.height}`} className="block h-auto w-full" role="img" aria-labelledby={`${CHART_ID}-title ${CHART_ID}-desc`} fontFamily={FONT}>
        <title id={`${CHART_ID}-title`}>Brand identity design cost: price vs. delivery time</title>
        <desc id={`${CHART_ID}-desc`}>{`${chart.points.filter((d) => !d.est).length} published brand identity packages, one per company, grouped into junior to mid designers, senior designers, small design studios, established design studios and big agencies, plus estimates for famous agencies that do not publish prices.`}</desc>
        <rect width={chart.width} height={chart.height} fill="#ffffff" />
        <text x={40} y={66} fontSize={34} fontWeight={700} fill="#000">Brand identity design cost</text>
        <text x={40} y={100} fontSize={19} fill="#000" fillOpacity={0.62}>Price vs. delivery time. Lower and further left is cheaper and faster.</text>
        <g transform="translate(860 30)" data-export-logo><path d={MARK} transform="scale(0.43)" fill="#000" /></g>
        {GROUPS.map((g, i) => {
          const x = 40 + [0, 250, 460, 0, 250][i], y = i < 3 ? 150 : 186;
          return (
            <g key={g.id} transform={`translate(${x} ${y})`} style={{ cursor: "pointer" }} onClick={() => setFocusGroup((v) => (v === g.id ? null : g.id))} onMouseEnter={() => setFocusGroup(g.id)} onMouseLeave={() => setFocusGroup(null)}>
              <circle cx={9} cy={-6} r={9} fill={g.fill} stroke={g.stroke} strokeWidth={g.id === "established" ? 1.5 : 0} />
              <text x={26} y={0} fontSize={17} fill="#000">{g.name}</text>
            </g>
          );
        })}
        <g transform="translate(500 186)"><circle cx={9} cy={-6} r={8} fill="#fff" stroke="#000" strokeWidth={2.5} /><text x={26} y={0} fontSize={17} fill="#000">Estimate (no published price)</text></g>
        <rect x={p.left} y={p.mid} width={p.x10 - p.left} height={p.bottom - p.mid} fill="#CCEFFC" fillOpacity={0.45} />
        <text x={p.left + 14} y={p.bottom - 14} fontSize={14} fontWeight={700} fill="#000">Fast and affordable</text>
        {chart.yGrid.map((y) => <line key={`y${y}`} x1={p.left} x2={p.right} y1={y} y2={y} stroke="#00AFEC" strokeOpacity={0.18} />)}
        {chart.xGrid.map((x) => <line key={`x${x}`} x1={x} x2={x} y1={p.top} y2={p.bottom} stroke="#00AFEC" strokeOpacity={0.18} />)}
        <line x1={p.left} x2={p.right} y1={p.band} y2={p.band} stroke="#000" strokeDasharray="4 5" strokeOpacity={0.5} />
        <line x1={p.left} x2={p.right} y1={p.mid} y2={p.mid} stroke="#000" strokeWidth={1.5} />
        <line x1={p.x10} x2={p.x10} y1={p.top} y2={p.bottom} stroke="#000" strokeWidth={1.5} />
        <line x1={p.left} x2={p.left} y1={p.top} y2={p.bottom} stroke="#000" strokeWidth={1.5} />
        <line x1={p.left} x2={p.right} y1={p.bottom} y2={p.bottom} stroke="#000" strokeWidth={1.5} />
        {chart.yTicks.map((t) => <text key={t.label} x={p.left - 10} y={t.y + 5} fontSize={14} textAnchor="end" fill="#000">{t.label}</text>)}
        <text x={p.left - 10} y={p.top + 18} fontSize={14} textAnchor="end" fill="#000">$100k+</text>
        {chart.xTicks.map((t) => <text key={t.label} x={t.x} y={p.bottom + 24} fontSize={14} textAnchor="middle" fill="#000">{t.label}</text>)}
        <text x={(p.left + p.right) / 2} y={p.bottom + 56} fontSize={16} textAnchor="middle" fill="#000">Weeks to deliver</text>
        <text x={p.left - 10} y={p.top - 14} fontSize={16} textAnchor="end" fill="#000">Price (USD)</text>
        {chart.points.map((d) => d.label?.leader && <line key={`l${d.name}`} x1={d.x} y1={d.y} x2={d.label.leader[0]} y2={d.label.leader[1]} stroke="#000" strokeWidth={0.8} strokeOpacity={0.45} opacity={dim(d.group)} />)}
        {chart.points.map((d) => {
          const g = groupOf(d.group);
          return (
            <g key={d.name} opacity={dim(d.group)} onMouseEnter={() => setHover(d)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(d)} onBlur={() => setHover(null)} tabIndex={0} aria-label={`${d.name}: ${d.price}, ${d.time}`} style={{ outline: "none" }}>
              <circle cx={d.x} cy={d.y} r={14} fill="transparent" data-ui />
              {d.est ? <circle cx={d.x} cy={d.y} r={6.5} fill="#fff" stroke="#000" strokeWidth={2.5} /> : <circle cx={d.x} cy={d.y} r={7} fill={g.fill} stroke={g.stroke} strokeWidth={d.group === "established" ? 1.5 : 0} />}
              {d.label && <text x={d.label.x} y={d.label.y} fontSize={13} fontWeight={700} textAnchor={d.label.anchor as "start" | "end"} fill="#000">{d.name}</text>}
            </g>
          );
        })}
        <text x={40} y={chart.height - 22} fontSize={13} fill="#000" fillOpacity={0.62}>Published prices checked on each provider's own page, November 2026. One dot per company. ebaqdesign.com</text>
      </svg>
      {hover && tip && (
        <div className="pointer-events-none absolute z-10 w-64 border border-black bg-white p-3 text-sm leading-snug shadow-[0_8px_24px_rgba(0,0,0,0.15)]" style={{ left: tip.left, top: tip.top, transform: `translate(${tip.right ? "calc(-100% - 14px)" : "14px"}, -50%)` }}>
          <p className="font-bold">{hover.name}</p>
          <p>{hover.package}</p>
          <p className="mt-1"><span className="font-bold">{hover.price}</span>{hover.time && hover.time !== "Not listed" ? ` · ${hover.time}` : ""}</p>
          <p className="mt-1">{groupOf(hover.group).name}</p>
          {hover.basis && <p className="mt-1">{hover.basis}</p>}
        </div>
      )}
    </figure>
  );
}
