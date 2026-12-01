import { STATES } from "./geo";

export const PARTIES = ["Party A", "Party B", "Party C", "Party D"];
export const PCOL = ["#2563EB", "#D97706", "#7C3AED", "#64748B"];

const FN = ["Aminu", "Hauwa", "Musa", "Zainab", "Ibrahim", "Fatima", "Yakubu", "Bala", "Sani", "Aisha", "Chinedu", "Ngozi", "Emeka", "Chioma", "Tunde", "Funke", "Kelechi", "Adamu", "Dauda", "Danjuma", "Esther", "Samuel", "Rhoda", "Istifanus", "Lami", "Gyang", "Dung", "Maryam", "Usman", "Blessing"];
const LN = ["Bello", "Garba", "Danjuma", "Abubakar", "Lawal", "Mohammed", "Okafor", "Eze", "Adeyemi", "Okonkwo", "Dung", "Gyang", "Pam", "Bature", "Jang", "Suleiman", "Ahmad", "Umar", "Idris", "Yusuf", "Nwosu", "Balogun"];
const PLACES = ["L.E.A. Primary School", "Central Primary School", "Town Hall", "Market Square", "Health Centre", "Emir’s Palace Ground", "Mosque Ground", "St. Peter’s Church Compound", "Community Secondary School", "Chief’s Palace", "Motor Park", "Dispensary", "Government Day School", "Youth Centre"];

export type Contact = { name: string; phone: string };
export type PU = { id: string; name: string; reg: number; rej: number; ag: Contact | null; a: number[] | null; i: number[] | null; t: string };
export type Ward = { n: string; co: Contact; p: PU[] };
export type LGA = { n: string; co: Contact; w: Ward[] };
export type Src = "i" | "a" | "c";
export type Row = { l: LGA; w: Ward; p: PU; i: number; j: number; k: number };

const pad = (n: number, l: number) => String(n).padStart(l, "0");
export const sm = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const fmt = (n: number) => n.toLocaleString("en");
export const pct = (x: number, t: number) => (t ? ((x / t) * 100).toFixed(1) + "%" : "–");
export const ini = (n: string) => n.split(" ").map((s) => s[0]).join("");

export function build(stateId: string, yr: string, cat: string): LGA[] {
  const st = STATES.find((s) => s.id === stateId) || STATES[0];
  let seed = ([...(stateId + yr + cat)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7) >>> 0) % 2147483646 + 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = <T,>(a: T[]) => a[(rnd() * a.length) | 0];
  const nm = () => pick(FN) + " " + pick(LN);
  const ph = () => "0800 555 " + (1000 + ((rnd() * 8999) | 0));
  return st.lgas.map((lg, i) => {
    const w0 = [0.24 + rnd() * 0.22, 0.24 + rnd() * 0.2, 0.14 + rnd() * 0.08, 0.08 + rnd() * 0.06];
    const lean = w0.map((x) => x / sm(w0));
    return {
      n: lg.name,
      co: { name: nm(), phone: ph() },
      w: lg.wards.map((wn, j) => ({
        n: wn,
        co: { name: nm(), phone: ph() },
        p: [0, 1, 2, 3, 4].map((k) => {
          const reg = 300 + ((rnd() * 500) | 0), acc = reg * (0.45 + rnd() * 0.2);
          const v = lean.map((x) => Math.round(acc * 0.95 * x * (0.8 + rnd() * 0.4)));
          const hasA = rnd() < 0.94, sub = hasA && rnd() < 0.9, inec = rnd() < 0.86;
          const p: PU = { id: `${st.code}-${pad(i + 1, 2)}-${pad(j + 1, 2)}-${pad(k + 1, 3)}`, name: pick(PLACES), reg, rej: 3 + ((rnd() * 14) | 0), ag: hasA ? { name: nm(), phone: ph() } : null, a: sub ? v.slice() : null, i: inec ? v.slice() : null, t: 8 + ((rnd() * 8) | 0) + ":" + pad((rnd() * 60) | 0, 2) };
          if (p.a && p.i && rnd() < 0.15) p.i[(rnd() * 4) | 0] += (rnd() > 0.5 ? 1 : -1) * (3 + ((rnd() * 22) | 0));
          return p;
        }),
      })),
    };
  });
}

export const flat = (L: LGA[]): Row[] => L.flatMap((l, i) => l.w.flatMap((w, j) => w.p.map((p, k) => ({ l, w, p, i, j, k }))));
export type Status = "match" | "clash" | "wait" | "done";
export const stat = (p: PU, res: Set<string>): Status => (p.a && p.i ? (p.a.every((x, q) => x === p.i![q]) ? "match" : res.has(p.id) ? "done" : "clash") : "wait");
export const sum = (ps: PU[], k: "i" | "a") => { const v = [0, 0, 0, 0]; ps.forEach((p) => p[k] && p[k]!.forEach((x, q) => (v[q] += x))); return v; };

export function health(ps: PU[], src: Src, res: Set<string>) {
  const k = src === "a" ? "a" : "i", v = sum(ps, k), t = sm(v) || 1;
  const lead = (v[0] - Math.max(v[1], v[2], v[3])) / t;
  const cl = ps.filter((p) => stat(p, res) === "clash").length, both = ps.filter((p) => p.a && p.i).length;
  const tone: "g" | "a" | "r" = lead < 0 || cl / (both || 1) > 0.2 ? "r" : lead > 0.05 ? "g" : "a";
  return { v, t, lead, cl, rep: ps.filter((p) => p[k]).length, n: ps.length, tone };
}
export const leader = (v: number[]) => { const o = v.map((_, q) => q).sort((a, b) => v[b] - v[a]); return { n: PARTIES[o[0]], m: (v[o[0]] - v[o[1]]) / (sm(v) || 1) }; };
export const topParty = (v: number[]) => PARTIES[v.indexOf(Math.max(...v))];
