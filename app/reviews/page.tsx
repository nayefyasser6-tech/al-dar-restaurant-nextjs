"use client";
import { useStore, PageHead, ReviewsBox, Reveal, REVIEWS } from "../lib";
export default function ReviewsPage() {
  const { lang, t } = useStore();
  return <>
    <PageHead eyebrow={t.reviewsEyebrow} title={t.reviewsTitle} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      <ReviewsBox />
      <div className="dishes" style={{ marginTop: 40 }}>
        {REVIEWS.map((r, i) => <Reveal key={i} delay={(i % 3) * 110}>
          <article className="dish"><div className="dish-body">
            <div className="stars">{"★".repeat(r.stars)}</div>
            <p className="dish-desc" style={{ fontSize: "1.02rem" }}>“{r.text[lang]}”</p>
            <div className="review-who"><b style={{ color: "#fff" }}>{r.who[lang]}</b> — {r.role[lang]}</div>
          </div></article></Reveal>)}
      </div>
    </div></section>
  </>;
}
