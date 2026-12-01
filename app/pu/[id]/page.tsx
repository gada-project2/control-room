"use client";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { flat, fmt, sm, stat, PARTIES as P, PCOL, Contact } from "@/lib/mock";
import { CallBtn, Chip, Crumbs, StatusChip } from "@/components/ui";

const STAFF = ["Unassigned", "Hauwa Bello (control room)", "Tunde Eze (control room)", "Legal team"];

function PuDetail() {
  const { id } = useParams<{ id: string }>();
  const { L, res, asg, assign, resolve } = useApp();
  const x = flat(L).find((r) => r.p.id === id) || flat(L)[0];
  const { l, w, p, i, j } = x;
  const st = stat(p, res);
  const Votes = ({ k, o }: { k: "i" | "a"; o: "i" | "a" }) => p[k] ? (
    <table className="tbl"><tbody>
      {P.map((n, q) => <tr key={n}><td><i className="pd" style={{ background: PCOL[q] }} />{n}</td><td className={`num ${p[o] && p[k]![q] !== p[o]![q] ? "bad" : ""}`}>{fmt(p[k]![q])}</td></tr>)}
      <tr><td><b>Total</b></td><td className="num">{fmt(sm(p[k]!))}</td></tr>
    </tbody></table>
  ) : <div className="mut" style={{ padding: "24px 0" }}>Not received yet</div>;
  const Who = ({ role, c }: { role: string; c: Contact | null }) => c
    ? <div className="row"><div><b>{c.name}</b><div className="mut">{role} · {c.phone}</div></div><CallBtn c={c} /></div>
    : <div className="row"><div><b>No agent assigned</b><div className="mut">{role}</div></div><Chip t="r">Unassigned</Chip></div>;
  return (
    <Shell title={`${p.id} · ${p.name}`} crumb={<Crumbs items={[["LGAs", "/lgas"], [l.n, `/lgas/${i}`], [w.n, `/lgas/${i}/${j}`], [p.id]]} />}>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
        <div className="card"><h3>INEC Results</h3><Votes k="i" o="a" /></div>
        <div className="card"><h3>Agent Results</h3><Votes k="a" o="i" /></div>
        <div className="card"><h3>Status</h3><StatusChip s={st} />
          <div className="mut" style={{ margin: "12px 0" }}>{p.a && p.ag ? <>Submitted by <b style={{ color: "var(--ink)" }}>{p.ag.name}</b> at {p.t}</> : "Agent has not submitted"}</div>
          {st === "clash" && <>
            <div className="field">Assign to
              <select value={asg[p.id] || "Unassigned"} onChange={(e) => assign(p.id, e.target.value)}>{STAFF.map((o) => <option key={o}>{o}</option>)}</select>
            </div>
            <button className="btn pri" onClick={() => resolve(p.id)}>Mark resolved</button>
          </>}
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}><h3>Who to call · in this order</h3>
        <Who role="Polling unit agent" c={p.ag} />
        <Who role={`Ward coordinator · ${w.n}`} c={w.co} />
        <Who role={`LGA coordinator · ${l.n}`} c={l.co} />
      </div>
    </Shell>
  );
}

export default function Page() {
  return <Suspense fallback={null}><PuDetail /></Suspense>;
}
