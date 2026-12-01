"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { useApp } from "./Providers";
import { flat, stat, Src } from "@/lib/mock";
import { STATES } from "@/lib/geo";

const Sel = ({ v, o, on }: { v: string; o: string[]; on: (v: string) => void }) => (
  <select value={v} onChange={(e) => on(e.target.value)}>{o.map((x) => <option key={x}>{x}</option>)}</select>
);

function Live() {
  const { yr, t0 } = useApp();
  const [ago, setAgo] = useState(0);
  useEffect(() => { const id = setInterval(() => setAgo(Math.max(0, Math.round((Date.now() - t0) / 1000))), 1000); return () => clearInterval(id); }, [t0]);
  return yr === "2027" ? <span className="pill"><i />Live · updated {ago}s ago</span> : <span className="pill mut">Final results</span>;
}

export default function Shell({ title, crumb, ctl, children }: { title: string; crumb: ReactNode; ctl?: boolean; children: ReactNode }) {
  const { L, src, setSrc, yr, setYr, cat, setCat, stateId, setStateId, res, toggleTheme } = useApp();
  const path = usePathname();
  const open = flat(L).filter((x) => stat(x.p, res) === "clash").length;
  const on = (...p: string[]) => (p.some((x) => path.startsWith(x)) ? "on" : "");
  const stateName = STATES.find((s) => s.id === stateId)!.name;
  return (
    <div className="app">
      <aside>
        <div className="brand"><b>◎</b><div>Control Room<small>Election monitoring</small></div></div>
        <Link href="/dashboard" className={on("/dashboard")}>Dashboard</Link>
        <Link href="/lgas" className={on("/lgas", "/pu")}>LGAs and wards</Link>
        <Link href="/clashes" className={on("/clashes")}>Clashes <em>{open}</em></Link>
        <Link href="/agents" className={on("/agents")}>Agents</Link>
        <div className="sp" />
        <a onClick={toggleTheme} style={{ cursor: "pointer" }}>Switch theme</a>
        <Link href="/login">Sign out</Link>
      </aside>
      <main>
        <header>
          <div><h1>{title}</h1><div className="crumb">{crumb}</div></div>
          <div className="bar">
            <Sel v={stateName} o={STATES.map((s) => s.name)} on={(n) => setStateId(STATES.find((s) => s.name === n)!.id)} />
            <Sel v={yr} o={["2027", "2023", "2019"]} on={setYr} />
            <Sel v={cat} o={["Presidential", "Governorship", "Senate", "House of Reps"]} on={setCat} />
            {ctl && (
              <div className="seg">
                {([["i", "INEC Results"], ["a", "Agent Results"], ["c", "Compare"]] as [Src, string][]).map(([k, t]) => (
                  <button key={k} className={src === k ? "on" : ""} onClick={() => setSrc(k)}>{t}</button>
                ))}
              </div>
            )}
            <Live />
            <button className="ibtn" onClick={toggleTheme} title="Switch theme">◐</button>
          </div>
        </header>
        <section className="fade">{children}</section>
      </main>
    </div>
  );
}
