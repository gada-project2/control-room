"use client";
import Link from "next/link";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { flat, health, leader, stat, topParty, PARTIES as P } from "@/lib/mock";
import { Avatar, Bars, CallBtn, Chip, Donut, Kpi, StatusChip } from "@/components/ui";
import { STATES } from "@/lib/geo";

const mins = (t: string) => { const [a, b] = t.split(":"); return +a * 60 + +b; };

export default function Dashboard() {
  const { L, src, res, cat, yr, stateId } = useApp();
  const f = flat(L), ps = f.map((x) => x.p), n = ps.length;
  const h = health(ps, src, res), ld = leader(h.v);
  const noag = ps.filter((p) => !p.ag).length, ai = ps.filter((p) => p.i).length, aa = ps.filter((p) => p.a).length;
  const rp = src === "a" ? aa : ai;
  const s = [0, 0.2, 0.38, 0.5, 0.6, 0.7, 0.76, 0.84, 0.9, 0.94, 0.98, 1].map((x, i) => ld.m * 100 * x + Math.sin(i * 1.7) * 1.4);
  const mn = Math.min(...s), mx = Math.max(...s);
  const pts = s.map((v, i) => `${i * 27 + 6},${74 - ((v - mn) / (mx - mn || 1)) * 62}`).join(" ");
  const stateName = STATES.find((x) => x.id === stateId)!.name;
  return (
    <Shell title="Dashboard" crumb={`${stateName} · ${cat} election · ${yr} · Sample data`} ctl>
      <div className="grid k4">
        <Kpi icon="★" label="Leading" value={ld.n} sub={`by ${(ld.m * 100).toFixed(1)} points`} />
        <Kpi icon="✓" label="Polling units reported" value={`${rp}/${n}`} sub={`INEC ${ai} · Agents ${aa}`} bar={(rp / n) * 100} />
        <Kpi icon="⚠" label="Open clashes" value={h.cl} sub="INEC and agents disagree" tone={h.cl ? "r" : "g"} />
        <Kpi icon="☎" label="Units with no agent" value={noag} sub="Assign before polling day" tone={noag ? "r" : "g"} />
      </div>
      <div className="grid k2" style={{ marginTop: 16 }}>
        <div className="card"><h3>Party standing</h3>
          <div className="split"><Donut v={h.v} /><div style={{ flex: 1, minWidth: 260 }}><Bars ps={ps} src={src} /></div></div>
        </div>
        <div className="card"><h3>Lead over time (points)</h3>
          <svg viewBox="0 0 310 84" width="100%"><polyline points={pts} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" /></svg>
          <div className="mut" style={{ fontSize: 12.5 }}>Margin of the leading party since results began.</div>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Areas at a glance · green doing well, amber watch, red problem</h3>
        <div className="tiles">
          {L.map((l, i) => { const hh = health(l.w.flatMap((w) => w.p), src, res); return (
            <Link key={l.n} href={`/lgas/${i}`} className={`tile ${hh.tone}`}><b>{l.n}</b><span>{topParty(hh.v)} leads · {hh.cl} clash{hh.cl === 1 ? "" : "es"}</span></Link>
          ); })}
        </div>
      </div>
      <div className="grid k2" style={{ marginTop: 16, gridTemplateColumns: "1fr 1fr" }}>
        <div className="card"><h3>Latest submissions</h3>
          {f.filter((x) => x.p.a && x.p.ag).sort((a, b) => mins(b.p.t) - mins(a.p.t)).slice(0, 6).map((x) => (
            <div className="row" key={x.p.id}>
              <div style={{ display: "flex", alignItems: "center" }}><Avatar name={x.p.ag!.name} /><div><b>{x.p.ag!.name}</b><div className="mut">{x.p.id} · {x.l.n}</div></div></div>
              <div style={{ textAlign: "right" }}><StatusChip s={stat(x.p, res)} /><div className="mut" style={{ fontSize: 12 }}>{x.p.t}</div></div>
            </div>
          ))}
        </div>
        <div className="card"><h3>Needs attention</h3>
          {f.filter((x) => stat(x.p, res) === "clash").slice(0, 5).map((x) => (
            <div className="row" key={x.p.id}>
              <div><Link href={`/pu/${x.p.id}`}><b>{x.p.id}</b></Link><div className="mut">{x.l.n} · {x.p.ag ? x.p.ag.name : "No agent"}</div></div>
              {x.p.ag ? <CallBtn c={x.p.ag} /> : <Chip t="r">Unassigned</Chip>}
            </div>
          ))}
          {!h.cl && <div className="mut">No open clashes</div>}
        </div>
      </div>
    </Shell>
  );
}
