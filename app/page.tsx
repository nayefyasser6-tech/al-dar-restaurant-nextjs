"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore, Reveal, Counter, DishCard, DISHES, CATS, money } from "./lib";

const CAT_IMG: Record<string, string> = {
  starters: "/images/appetizer.jpg", mains: "/images/salmon.jpg", grill: "/images/skewers.jpg",
  desserts: "/images/dessert1.jpg", drinks: "/images/drink2.jpg",
};

export default function Home() {
  const { lang, t } = useStore();
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const f = () => setScrollY(window.scrollY); f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const featured = [DISHES[9], DISHES[4], DISHES[12]];
  const stats = [27, 30, 12400, 35];
  return <>
    <section className="hero">
      <div className="hero-bg"><img className="hero-img" src="/images/grillsteak.jpg" alt="Al Dar charcoal grill"
        style={{ transform: `translateY(${scrollY * 0.28}px) scale(1.08)` }} /></div>
      <div className="wrap"><div className="hero-content">
        <span className="eyebrow">{t.heroEyebrow}</span>
        <h1>{t.heroTitleA}<br /><span className="grad">{t.heroTitleB}</span></h1>
        <p>{t.heroText}</p>
        <div className="hero-btns">
          <Link className="btn btn-primary" href="/menu">{t.browseMenu}</Link>
          <Link className="btn btn-ghost" href="/reservations">{t.bookNow}</Link>
        </div>
        <div className="hero-meta">{t.heroMeta.map((m) => <span key={m}>{m}</span>)}</div>
      </div></div>
      <div className="hero-card">
        <img src="/images/skewers.jpg" alt={t.dishToday} />
        <h3>{t.dishToday}</h3>
        <p>{t.dishTodayText} {money(29)}</p>
        <Link className="btn btn-silver" style={{ width: "100%", marginTop: 14, padding: 11 }} href="/dish/10">{t.orderNow}</Link>
      </div>
      <div className="scroll-hint">{t.scrollHint}<br />⌄</div>
    </section>

    <div className="marquee" aria-hidden="true"><div className="marquee-track">
      {[0, 1].map((k) => <span key={k} style={{ display: "flex", gap: 48 }}>
        {t.marquee.map((x) => <span key={x}>✦ {x}</span>)}</span>)}
    </div></div>

    <section style={{ paddingBottom: 20 }}><div className="wrap"><div className="stats">
      {stats.map((n, i) => <Reveal key={n} delay={i * 110}>
        <div className="stat"><b><Counter to={n} suffix={t.stats[i][0]} /></b><span>{t.stats[i][1]}</span></div>
      </Reveal>)}
    </div></div></section>

    <section><div className="wrap">
      <Reveal><div className="sec-head">
        <span className="eyebrow">{t.menuEyebrow}</span><h2>{t.exploreCats}</h2><p>{t.exploreText}</p>
      </div></Reveal>
      <div className="cat-tiles">
        {CATS.map((c, i) => <Reveal key={c} delay={i * 90}>
          <Link className="cat-tile" href={`/menu?cat=${c}`}>
            <img src={CAT_IMG[c]} alt={t.cats[c]} loading="lazy" />
            <span>{t.cats[c]}<small>{DISHES.filter((d) => d.cat === c).length} {lang === "ar" ? "أطباق" : "dishes"} →</small></span>
          </Link></Reveal>)}
      </div>
    </div></section>

    <section style={{ paddingTop: 20 }}><div className="wrap">
      <Reveal><div className="sec-head">
        <span className="eyebrow">{t.featuredEyebrow}</span><h2>{t.featuredTitle}</h2><p>{t.featuredText}</p>
      </div></Reveal>
      <div className="dishes">{featured.map((d, i) => <DishCard key={d.id} d={d} i={i} />)}</div>
      <div style={{ textAlign: "center", marginTop: 38 }}>
        <Link className="btn btn-primary" href="/menu">{t.viewFullMenu}</Link>
      </div>
    </div></section>

    <section style={{ paddingTop: 20 }}><div className="wrap">
      <div className="split">
        <Reveal variant="from-right"><div className="story-imgs">
          <img className="main-img" src="/images/chef.jpg" alt="Chef Samer" loading="lazy" />
          <div className="exp-badge"><b>27</b>{t.yearsPassion}</div>
        </div></Reveal>
        <Reveal variant="from-left"><div>
          <span className="eyebrow">{t.storyEyebrow}</span>
          <h2>{t.aboutTeaserTitle}</h2>
          <p>{t.aboutTeaserText}</p>
          <p>{t.storyQuote}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <Link className="btn btn-primary" href="/about">{t.readStory}</Link>
            <Link className="btn btn-ghost" href="/gallery">{t.nav.gallery}</Link>
          </div>
        </div></Reveal>
      </div>
    </div></section>

    <section style={{ paddingTop: 20 }}><div className="wrap">
      <Reveal variant="zoom"><div className="panel" style={{ textAlign: "center" }}>
        <span className="eyebrow">{t.reserveEyebrow}</span>
        <h2 style={{ color: "#fff", fontSize: "clamp(1.9rem,4vw,2.8rem)", margin: "12px 0" }}>{t.reserveCtaTitle}</h2>
        <p style={{ color: "var(--silver-2)", lineHeight: 2, maxWidth: 560, margin: "0 auto 26px" }}>{t.reserveCtaText}</p>
        <Link className="btn btn-primary" href="/reservations">{t.bookNow}</Link>
      </div></Reveal>
    </div></section>
  </>;
}
