"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore, PageHead, Reveal } from "../lib";

export default function LoginPage() {
  const { t, user, login, logout, toast } = useStore();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = t.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.errEmail;
    if (form.password.length < 4) e.password = t.errPassword;
    setErrors(e);
    if (Object.keys(e).length) return;
    login({ name: form.name.trim(), email: form.email.trim() });
    toast(t.loginToast(form.name.trim().split(" ")[0]));
    router.push("/dashboard");
  };
  return <>
    <PageHead eyebrow={t.nav.login} title={t.loginTitle} text={t.loginText} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      <Reveal variant="zoom"><div className="panel login-card">
        {user ? <>
          <p className="auth-note" style={{ textAlign: "center", fontSize: "1.05rem" }}>{t.loggedInAs(user.name)}<br />
            <span dir="ltr">{user.email}</span></p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn btn-primary" style={{ flex: 1 }} href="/dashboard">{t.nav.dashboard}</Link>
            <button className="btn btn-ghost" style={{ flex: 1 }}
              onClick={() => { logout(); toast(t.logoutToast); }}>{t.logout}</button>
          </div>
        </> : <>
          <div className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
            <div className="field"><label>{t.yourName}</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.yourNamePh} />
              {errors.name && <span className="err">{errors.name}</span>}</div>
            <div className="field"><label>{t.email}</label>
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@email.com" dir="ltr" style={{ textAlign: "start" }} />
              {errors.email && <span className="err">{errors.email}</span>}</div>
            <div className="field"><label>{t.password}</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder={t.passwordPh} dir="ltr" style={{ textAlign: "start" }}
                onKeyDown={(e) => e.key === "Enter" && submit()} />
              {errors.password && <span className="err">{errors.password}</span>}</div>
          </div>
          <button className="btn btn-primary" style={{ width: "100%", marginTop: 18 }} onClick={submit}>{t.loginBtn}</button>
          <p style={{ textAlign: "center", color: "var(--silver-3)", margin: "16px 0 10px" }}>— {t.orWord} —</p>
          <Link className="btn btn-ghost" style={{ width: "100%" }} href="/menu">{t.continueGuest}</Link>
          <p style={{ color: "var(--silver-3)", textAlign: "center", fontSize: ".9rem", marginBottom: 0 }}>{t.guestNote}</p>
        </>}
      </div></Reveal>
    </div></section>
  </>;
}
