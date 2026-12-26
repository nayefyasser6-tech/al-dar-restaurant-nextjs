"use client";
import { useStore, PageHead, Reveal, ContactForm } from "../lib";
export default function ContactPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.contactEyebrow} title={t.contactTitle} text={t.contactText} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      <div className="contact-grid">
        <Reveal variant="from-right"><div className="info-card">
          <div className="info-row"><span className="info-ico">📍</span><div><b>{t.address}</b><span>{t.addressVal}</span></div></div>
          <div className="info-row"><span className="info-ico">🕐</span><div><b>{t.hours}</b><span style={{ whiteSpace: "pre-line" }}>{t.hoursVal}</span></div></div>
          <div className="info-row"><span className="info-ico">📞</span><div><b>{t.phoneLabel}</b><span dir="ltr">+90 555 123 45 67</span></div></div>
          <div className="info-row"><span className="info-ico">✉️</span><div><b>{t.emailLabel}</b><span>hello@aldar.example</span></div></div>
          <div className="map-fake"><span className="map-pin">📍</span><span>{t.mapLabel}</span></div>
        </div></Reveal>
        <Reveal variant="from-left"><ContactForm /></Reveal>
      </div>
    </div></section>
  </>;
}
