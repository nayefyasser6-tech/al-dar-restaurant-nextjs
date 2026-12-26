"use client";
import Link from "next/link";
import { useStore, PageHead, Reveal } from "../lib";
export default function PrivacyPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.nav.privacy} title={t.privacyTitle} text={t.privacyText} />
    <section style={{ paddingTop: 10 }}><div className="wrap"><div className="legal-body">
      {t.privacyBody.map(([h, b], i) => <Reveal key={h} delay={i * 80}>
        <div className="dash-card"><h3>{h}</h3><p>{b}</p></div></Reveal>)}
      <div style={{ textAlign: "center", marginTop: 26 }}>
        <Link className="btn btn-primary" href="/contact">{t.nav.contact}</Link>
      </div>
    </div></div></section>
  </>;
}
