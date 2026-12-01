"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { flat, stat } from "@/lib/mock";
import { Crumbs, StatusChip } from "@/components/ui";

export default function Clashes() {
  const { L, res, asg } = useApp();
  const router = useRouter();
  const [fl, setFl] = useState("All LGAs");
  const rows = flat(L).filter((x) => ["clash", "done"].includes(stat(x.p, res)) && (fl === "All LGAs" || x.l.n === fl));
  return (
    <Shell title="Clashes" crumb={<Crumbs items={[["Where INEC and agent figures disagree"]]} />}>
      <div className="bar" style={{ marginBottom: 14 }}>
        <select value={fl} onChange={(e) => setFl(e.target.value)}>{["All LGAs", ...L.map((l) => l.n)].map((o) => <option key={o}>{o}</option>)}</select>
      </div>
      <div className="card scroll"><table className="tbl"><thead><tr><th>Polling unit</th><th className="num">Vote gap</th><th>Agent</th><th>Assigned to</th><th>Status</th></tr></thead>
        <tbody>{rows.map((x) => {
          const gap = x.p.a!.reduce((s, v, q) => s + Math.abs(v - x.p.i![q]), 0);
          return (
            <tr key={x.p.id} className="go" onClick={() => router.push(`/pu/${x.p.id}`)}>
              <td><b>{x.p.id}</b><div className="mut">{x.l.n} · {x.w.n}</div></td><td className="num">{gap}</td>
              <td>{x.p.ag ? <>{x.p.ag.name}<div className="mut">{x.p.ag.phone}</div></> : "–"}</td>
              <td>{asg[x.p.id] || "Unassigned"}</td><td><StatusChip s={stat(x.p, res)} /></td>
            </tr>);
        })}{!rows.length && <tr><td colSpan={5} className="mut">No clashes</td></tr>}</tbody></table></div>
    </Shell>
  );
}
