"use client";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/Providers";
import { flat, PARTIES as P } from "@/lib/mock";

export default function AgentApp() {
  const { L, submit } = useApp();
  const rows = flat(L);
  const x = rows.find((r) => r.p.ag && !r.p.a) || rows[0];
  const [vals, setVals] = useState<string[]>(["", "", "", "", "", ""]);
  const set = (n: number, v: string) => setVals(vals.map((o, q) => (q === n ? v.replace(/\D/g, "") : o)));
  return (
    <div className="center">
      <div className="phone card" style={{ width: "100%" }}>
        <div className="mut">Signed in as</div>
        <h1>{x.p.ag!.name}</h1>
        <div className="mut" style={{ marginBottom: 18 }}>Polling unit {x.p.id} · {x.p.name}<br />{x.l.n} · {x.w.n}</div>
        <div className="field">Accredited voters<input className="in" inputMode="numeric" placeholder="0" value={vals[0]} onChange={(e) => set(0, e.target.value)} /></div>
        {P.map((n, q) => <div className="field" key={n}>{n} votes<input className="in" inputMode="numeric" placeholder="0" value={vals[q + 1]} onChange={(e) => set(q + 1, e.target.value)} /></div>)}
        <div className="field">Rejected votes<input className="in" inputMode="numeric" placeholder="0" value={vals[5]} onChange={(e) => set(5, e.target.value)} /></div>
        <div className="drop" style={{ marginBottom: 16 }}>Tap to add a photo of the result sheet</div>
        <button className="btn pri" style={{ width: "100%", padding: 13 }} onClick={() => submit(x.i, x.j, x.k, [1, 2, 3, 4].map((q) => +vals[q] || 0))}>Submit result</button>
        <p style={{ textAlign: "center" }}><Link href="/login" className="mut">Sign out</Link></p>
      </div>
    </div>
  );
}
