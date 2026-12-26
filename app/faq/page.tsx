"use client";
import Link from "next/link";
import { useStore, PageHead, Reveal } from "../lib";
export default function FaqPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.faqEyebrow} title={t.nav.faq} text={t.faqText} />
    <section style={{ paddingTop: 10 }}><div className="wrap"><div className="legal-body">
      {t.faqItems.map(([q, a], i) => <Reveal key={q} delay={i * 70}>
        <div className="dash-card"><h3>{q}</h3><p>{a}</p></div></Reveal>)}
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 26 }}>
        <Link className="btn btn-ghost" href="/privacy">{t.nav.privacy}</Link>
        <Link className="btn btn-ghost" href="/terms">{t.nav.terms}</Link>
        <Link className="btn btn-primary" href="/contact">{t.nav.contact}</Link>
      </div>
    </div></div></section>
  </>;
}
