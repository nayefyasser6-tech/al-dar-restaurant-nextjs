"use client";
import Link from "next/link";
import { useStore, PageHead, Reveal } from "../lib";
export default function TermsPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.nav.terms} title={t.termsTitle} text={t.termsText} />
    <section style={{ paddingTop: 10 }}><div className="wrap"><div className="legal-body">
      {t.termsBody.map(([h, b], i) => <Reveal key={h} delay={i * 80}>
        <div className="dash-card"><h3>{h}</h3><p>{b}</p></div></Reveal>)}
      <div style={{ textAlign: "center", marginTop: 26 }}>
        <Link className="btn btn-primary" href="/menu">{t.browseMenu}</Link>
      </div>
    </div></div></section>
  </>;
}
