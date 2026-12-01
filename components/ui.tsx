"use client";
import Link from "next/link";
import { ReactNode } from "react";
import { PARTIES as P, PCOL, Src, PU, Status, sum, sm, fmt, pct, ini, Contact } from "@/lib/mock";

export const Chip = ({ t, children }: { t: "g" | "a" | "r"; children: ReactNode }) => <span className={`chip ${t}`}>{children}</span>;
export const Dot = ({ t }: { t: string }) => <i className={`dot ${t}`} />;
export const Avatar = ({ name }: { name: string }) => <span className="av">{ini(name)}</span>;

export function StatusChip({ s }: { s: Status }) {
  if (s === "match") return <Chip t="g">Matching</Chip>;
  if (s === "clash") return <Chip t="r">Not matching</Chip>;
  if (s === "done") return <Chip t="g">Resolved</Chip>;
  return <Chip t="a">Waiting</Chip>;
}
export const CallBtn = ({ c }: { c: Contact }) => <a className="btn call" href={"tel:" + c.phone.replace(/\s/g, "")}>Call</a>;

export function Crumbs({ items }: { items: [string, string?][] }) {
  return <>{items.map(([t, h], x) => <span key={x}>{x > 0 && " / "}{h ? <Link href={h} style={{ color: "var(--acc)" }}>{t}</Link> : t}</span>)}</>;
}

function Row({ n, c, v, t, m, o, tag }: any) {
  return (
    <div className="br">
      <span>{n}{tag && <small>{tag}</small>}</span>
      <div className="tr"><b style={{ width: `${m ? (v / m) * 100 : 0}%`, background: c, opacity: o }} /></div>
      <em>{fmt(v)} · {pct(v, t)}</em>
    </div>
  );
}
export function Bars({ ps, src }: { ps: PU[]; src: Src }) {
  const vi = sum(ps, "i"), va = sum(ps, "a"), ti = sm(vi), ta = sm(va), m = Math.max(...vi, ...va);
  return <>{P.map((n, q) => src === "c" ? (
    <div key={q}><Row n={n} c={PCOL[q]} v={vi[q]} t={ti} m={m} o={1} tag="INEC" /><Row n="" c={PCOL[q]} v={va[q]} t={ta} m={m} o={0.4} tag="Agents" /></div>
  ) : src === "i" ? <Row key={q} n={n} c={PCOL[q]} v={vi[q]} t={ti} m={m} o={1} /> : <Row key={q} n={n} c={PCOL[q]} v={va[q]} t={ta} m={m} o={1} />)}</>;
}
export function Donut({ v }: { v: number[] }) {
  const t = sm(v) || 1; let c = 0;
  const g = v.map((x, q) => { const s = c; c += (x / t) * 100; return `${PCOL[q]} ${s}% ${c}%`; }).join(",");
  return <div className="donut" style={{ background: `conic-gradient(${g})` }}><div><b>{((v[0] / t) * 100).toFixed(0)}%</b><span>Party A</span></div></div>;
}
export function ShareBar({ v, t }: { v: number; t: number }) {
  return <div className="mb"><div className="tr"><b style={{ width: `${(v / t) * 100}%`, background: "#2563EB" }} /></div><span>{pct(v, t)}</span></div>;
}
export const Kpi = ({ icon, label, value, sub, tone, bar }: { icon: string; label: string; value: ReactNode; sub: string; tone?: "r" | "g"; bar?: number }) => (
  <div className={`card kpi ${tone || ""}`}><div className="ic">{icon}</div><span>{label}</span><b>{value}</b><span>{sub}</span>{bar !== undefined && <div className="pb"><b style={{ width: `${bar}%` }} /></div>}</div>
);
export const Field = ({ label, children }: { label: string; children: ReactNode }) => <div className="field">{label}{children}</div>;
