"use client";
import { useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { health, topParty } from "@/lib/mock";
import { Chip, Crumbs, Dot, ShareBar } from "@/components/ui";

export default function Lgas() {
  const { L, src, res } = useApp();
  const router = useRouter();
  return (
    <Shell title="LGAs" crumb={<Crumbs items={[["LGAs"]]} />} ctl>
      <div className="card scroll"><table className="tbl"><thead><tr><th>LGA</th><th>Leading</th><th className="num">Party A share</th><th className="num">Reported</th><th className="num">Clashes</th></tr></thead>
        <tbody>{L.map((l, i) => { const hh = health(l.w.flatMap((w) => w.p), src, res); return (
          <tr key={l.n} className="go" onClick={() => router.push(`/lgas/${i}`)}>
            <td><Dot t={hh.tone} /><b>{l.n}</b></td><td>{topParty(hh.v)}</td>
            <td className="num"><ShareBar v={hh.v[0]} t={hh.t} /></td><td className="num">{hh.rep}/{hh.n}</td>
            <td className="num">{hh.cl ? <Chip t="r">{hh.cl}</Chip> : <Chip t="g">0</Chip>}</td>
          </tr>); })}</tbody></table></div>
    </Shell>
  );
}
