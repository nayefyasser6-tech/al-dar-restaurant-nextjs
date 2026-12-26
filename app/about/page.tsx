"use client";
import Link from "next/link";
import { useStore, PageHead, Reveal } from "../lib";
export default function AboutPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.storyEyebrow} title={`${t.storyTitleA} ${t.storyTitleB}`} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      <div className="split">
        <Reveal variant="from-right"><div className="story-imgs">
          <img className="main-img" src="/images/chef.jpg" alt="Chef Samer" />
          <img className="small-img" src="/images/gallery2.jpg" alt="Al Dar dishes" loading="lazy" />
          <div className="exp-badge"><b>27</b>{t.yearsPassion}</div>
        </div></Reveal>
        <Reveal variant="from-left"><div>
          <span className="eyebrow">{t.storyEyebrow}</span>
          <h2>{t.storyTitleA}<br />{t.storyTitleB}</h2>
          <p>{t.storyP1}</p><p>{t.storyQuote}</p>
          <div className="feature-list">
            {t.features.map(([b, s]) => <div className="feature" key={b}><b>{b}</b><span>{s}</span></div>)}
          </div>
          <Link className="btn btn-primary" style={{ marginTop: 28 }} href="/reservations">{t.liveIt}</Link>
        </div></Reveal>
      </div>
    </div></section>
  </>;
}
