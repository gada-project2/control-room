"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import { useApp } from "@/components/Providers";
import { Crumbs, Field } from "@/components/ui";

export default function AddAgent() {
  const { L, setAgent, toast } = useApp();
  const router = useRouter();
  const [name, setName] = useState(""), [phone, setPhone] = useState("");
  const [i, setI] = useState(0), [j, setJ] = useState(0), [k, setK] = useState(0);
  const l = L[i], w = l.w[j];
  const save = () => {
    if (!name.trim() || !phone.trim()) return toast("Enter the agent’s name and phone number");
    setAgent(i, j, k, { name: name.trim(), phone: phone.trim() });
    toast("Agent saved"); router.push("/agents");
  };
  return (
    <Shell title="Add agent" crumb={<Crumbs items={[["Agents", "/agents"], ["Add agent"]]} />}>
      <div className="grid k2" style={{ gridTemplateColumns: "1.2fr 1fr" }}>
        <div className="card">
          <Field label="Full name"><input className="in" placeholder="e.g. Hauwa Bello" value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label="Phone number"><input className="in" placeholder="0800 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
          <Field label="LGA"><select value={i} onChange={(e) => { setI(+e.target.value); setJ(0); setK(0); }}>{L.map((x, n) => <option key={x.n} value={n}>{x.n}</option>)}</select></Field>
          <Field label="Ward"><select value={j} onChange={(e) => { setJ(+e.target.value); setK(0); }}>{l.w.map((x, n) => <option key={x.n} value={n}>{x.n}</option>)}</select></Field>
          <Field label="Polling unit"><select value={k} onChange={(e) => setK(+e.target.value)}>{w.p.map((p, n) => <option key={p.id} value={n}>{p.id} · {p.name}{p.ag ? " (has agent)" : ""}</option>)}</select></Field>
          <Field label="Backup agent, optional"><input className="in" placeholder="Name and phone" /></Field>
          <button className="btn pri" onClick={save}>Save agent</button>
        </div>
        <div className="card"><h3>Add many at once</h3>
          <div className="drop">Drop a spreadsheet here<br /><small>Name, phone, polling unit code</small></div>
          <p className="mut">Agents sign in with their phone number and a one-time code. Nothing to remember on election morning.</p>
        </div>
      </div>
    </Shell>
  );
}
