"use client";
import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { fmt, sm, stat } from "@/lib/mock";
import { Avatar, Chip, Crumbs, StatusChip } from "@/components/ui";

function Units() {
  const { lga, ward } = useParams<{ lga: string; ward: string }>();
  const { L, src, res } = useApp();
  const router = useRouter();
  const i = +lga, j = +ward, l = L[i] || L[0], w = l.w[j] || l.w[0];
  const tot = (a: number[] | null) => (a ? fmt(sm(a)) : <span className="mut">Waiting</span>);
  return (
    <Shell title={w.n} crumb={<Crumbs items={[["LGAs", "/lgas"], [l.n, `/lgas/${i}`], [w.n]]} />} ctl>
      <div className="card scroll"><table className="tbl"><thead><tr><th>Polling unit</th><th>Agent</th>
        {src !== "a" && <th className="num">INEC total</th>}{src !== "i" && <th className="num">Agent total</th>}<th>Status</th></tr></thead>
        <tbody>{w.p.map((p) => (
          <tr key={p.id} className="go" onClick={() => router.push(`/pu/${p.id}`)}>
            <td><b>{p.id}</b><div className="mut">{p.name}</div></td>
            <td>{p.ag ? <><Avatar name={p.ag.name} />{p.ag.name}</> : <Chip t="r">No agent</Chip>}</td>
            {src !== "a" && <td className="num">{tot(p.i)}</td>}{src !== "i" && <td className="num">{tot(p.a)}</td>}
            <td><StatusChip s={stat(p, res)} /></td>
          </tr>))}</tbody></table></div>
    </Shell>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Units /></Suspense>;
}
