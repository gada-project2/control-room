"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [role, setRole] = useState<"cr" | "ag">("cr");
  const router = useRouter();
  return (
    <div className="center">
      <div className="login card">
        <div className="brand" style={{ color: "var(--ink)", paddingBottom: 18 }}>
          <b style={{ color: "#fff" }}>◎</b><div>Control Room<small>Election monitoring</small></div>
        </div>
        <div className="tabs">
          <div className="seg">
            <button className={role === "cr" ? "on" : ""} onClick={() => setRole("cr")}>Control room</button>
            <button className={role === "ag" ? "on" : ""} onClick={() => setRole("ag")}>Agent</button>
          </div>
        </div>
        <div className="field">Phone number<input className="in" defaultValue="0800 555 0100" /></div>
        <div className="field">One-time code<input className="in" defaultValue="482913" /></div>
        <button className="btn pri" style={{ width: "100%", padding: 12 }} onClick={() => router.push(role === "cr" ? "/dashboard" : "/agent")}>Continue</button>
        <p className="mut" style={{ textAlign: "center", fontSize: 12, marginBottom: 0 }}>We send a code by SMS. No passwords.</p>
      </div>
    </div>
  );
}
