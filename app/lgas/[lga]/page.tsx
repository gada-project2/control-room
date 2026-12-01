"use client";
import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { health, topParty } from "@/lib/mock";
import { Chip, Crumbs, Dot, ShareBar } from "@/components/ui";

function Wards() {
  const { lga } = useParams<{ lga: string }>();
  const { L, src, res } = useApp();
  const router = useRouter();
  const i = +lga, l = L[i] || L[0];
  return (
    <Shell title={l.n} crumb={<Crumbs items={[["LGAs", "/lgas"], [l.n]]} />} ctl>
      <div className="card scroll"><table className="tbl"><thead><tr><th>Ward</th><th>Leading</th><th className="num">Party A share</th><th className="num">Reported</th><th className="num">Clashes</th></tr></thead>
        <tbody>{l.w.map((w, j) => { const hh = health(w.p, src, res); return (
          <tr key={w.n} className="go" onClick={() => router.push(`/lgas/${i}/${j}`)}>
            <td><Dot t={hh.tone} /><b>{w.n}</b></td><td>{topParty(hh.v)}</td>
            <td className="num"><ShareBar v={hh.v[0]} t={hh.t} /></td><td className="num">{hh.rep}/{hh.n}</td>
            <td className="num">{hh.cl ? <Chip t="r">{hh.cl}</Chip> : <Chip t="g">0</Chip>}</td>
          </tr>); })}</tbody></table></div>
    </Shell>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Wards /></Suspense>;
}
