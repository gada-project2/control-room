"use client";
import Link from "next/link";
import { useState } from "react";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { flat, stat } from "@/lib/mock";
import { Avatar, CallBtn, Chip, Crumbs, Kpi } from "@/components/ui";

export default function Agents() {
  const { L, res } = useApp();
  const [q, setQ] = useState(""), [fl, setFl] = useState("All LGAs");
  const all = flat(L), ps = all.map((x) => x.p);
  const rows = all.filter((x) => (fl === "All LGAs" || x.l.n === fl) && (!q || (x.p.ag && x.p.ag.name.toLowerCase().includes(q.toLowerCase()))));
  return (
    <Shell title="Agents" crumb={<Crumbs items={[["Everyone assigned to a polling unit"]]} />}>
      <div className="grid k4" style={{ marginBottom: 16 }}>
        <Kpi icon="☎" label="Agents" value={ps.filter((p) => p.ag).length} sub="Assigned" />
        <Kpi icon="✓" label="Submitted" value={ps.filter((p) => p.ag && p.a).length} sub="Results in" tone="g" />
        <Kpi icon="…" label="Not yet" value={ps.filter((p) => p.ag && !p.a).length} sub="Still to submit" />
        <Kpi icon="⚠" label="Unassigned units" value={ps.filter((p) => !p.ag).length} sub="Need an agent" tone="r" />
      </div>
      <div className="bar" style={{ marginBottom: 14, justifyContent: "space-between" }}>
        <div className="bar">
          <input className="in" placeholder="Search agent name" value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={fl} onChange={(e) => setFl(e.target.value)}>{["All LGAs", ...L.map((l) => l.n)].map((o) => <option key={o}>{o}</option>)}</select>
        </div>
        <Link href="/agents/new" className="btn pri">Add agent</Link>
      </div>
      <div className="card scroll"><table className="tbl"><thead><tr><th>Agent</th><th>Phone</th><th>Unit</th><th>Area</th><th>Status</th><th /></tr></thead>
        <tbody>{rows.map((x) => { const p = x.p, st = stat(p, res); return (
          <tr key={p.id}>
            <td>{p.ag ? <><Avatar name={p.ag.name} /><b>{p.ag.name}</b></> : <b>–</b>}</td>
            <td>{p.ag ? p.ag.phone : "–"}</td><td>{p.id}</td><td className="mut">{x.l.n} · {x.w.n}</td>
            <td>{!p.ag ? <Chip t="r">Unassigned</Chip> : !p.a ? <Chip t="a">Not yet</Chip> : st === "clash" ? <Chip t="r">Clash</Chip> : <Chip t="g">Submitted</Chip>}</td>
            <td>{p.ag && <CallBtn c={p.ag} />}</td>
          </tr>); })}</tbody></table></div>
    </Shell>
  );
}
