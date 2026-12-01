"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { build, LGA, Src, Contact } from "@/lib/mock";

type Ctx = {
  L: LGA[]; src: Src; setSrc: (s: Src) => void; yr: string; setYr: (v: string) => void;
  cat: string; setCat: (v: string) => void; stateId: string; setStateId: (v: string) => void;
  theme: string; toggleTheme: () => void; res: Set<string>; resolve: (id: string) => void;
  asg: Record<string, string>; assign: (id: string, who: string) => void;
  setAgent: (i: number, j: number, k: number, c: Contact) => void;
  submit: (i: number, j: number, k: number, v: number[]) => void;
  toast: (m: string) => void; t0: number;
};
const C = createContext<Ctx>(null as any);
export const useApp = () => useContext(C);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [src, setSrc] = useState<Src>("c");
  const [yr, setYr] = useState("2027");
  const [cat, setCat] = useState("Governorship");
  const [stateId, setStateId] = useState("plateau");
  const [theme, setTheme] = useState("light");
  const [res, setRes] = useState<Set<string>>(new Set());
  const [asg, setAsg] = useState<Record<string, string>>({});
  const [, setTick] = useState(0);
  const [t0, setT0] = useState(0);
  const [msg, setMsg] = useState("");
  const L = useMemo(() => build(stateId, yr, cat), [stateId, yr, cat]);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => setT0(Date.now()), []);

  // Live feel: every few seconds a few more INEC results arrive
  useEffect(() => {
    if (yr !== "2027") return;
    const id = setInterval(() => {
      let n = 0;
      L.forEach((l) => l.w.forEach((w) => w.p.forEach((p) => { if (n < 3 && !p.i && p.a) { p.i = p.a.slice(); n++; } })));
      setT0(Date.now()); setTick((x) => x + 1);
    }, 9000);
    return () => clearInterval(id);
  }, [L, yr]);

  const toast = useCallback((m: string) => { setMsg(m); setTimeout(() => setMsg(""), 2600); }, []);
  const value: Ctx = {
    L, src, setSrc, yr, setYr, cat, setCat, stateId, setStateId, theme, t0, toast,
    toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    res, resolve: (id) => { setRes(new Set(res).add(id)); toast("Marked resolved"); },
    asg, assign: (id, who) => { setAsg({ ...asg, [id]: who }); toast("Assigned to " + who); },
    setAgent: (i, j, k, c) => { L[i].w[j].p[k].ag = c; setTick((x) => x + 1); },
    submit: (i, j, k, v) => { L[i].w[j].p[k].a = v; setTick((x) => x + 1); toast("Result submitted. Thank you."); },
  };
  return <C.Provider value={value}>{children}{msg && <div className="toast">{msg}</div>}</C.Provider>;
}
