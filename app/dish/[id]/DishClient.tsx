"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore, Reveal, DishCard, DISHES, EXTRAS, REMOVALS, money, plainTag } from "../../lib";


export default function DishClient({ params }: { params: { id: string } }) {
  const { lang, t, favs, toggleFav, addToCart } = useStore();
  const router = useRouter();
  const dish = DISHES.find((d) => d.id === Number(params.id)) ?? DISHES[0];
  const [qty, setQty] = useState(1);
  const [doneness, setDoneness] = useState(1);
  const [extras, setExtras] = useState<string[]>([]);
  const [removals, setRemovals] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const unit = dish.price + EXTRAS.filter((e) => extras.includes(e.key)).reduce((s, e) => s + e.price, 0);
  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const related = DISHES.filter((d) => d.cat === dish.cat && d.id !== dish.id).slice(0, 3);
  const add = (goCart: boolean) => {
    addToCart({ key: `${dish.id}-${doneness}-${extras.join(".")}-${removals.join(".")}-${note}`,
      dishId: dish.id, img: dish.img, unit, qty, doneness, extras, removals, note });
    if (goCart) router.push("/cart");
  };
  return <>
    <section className="page-hero" style={{ paddingBottom: 30 }}><div className="wrap">
      <Link className="mini-btn" href="/menu">{t.dishBack}</Link>
    </div></section>
    <section style={{ paddingTop: 10 }}><div className="wrap">
      <div className="split" style={{ alignItems: "start" }}>
        <Reveal variant="from-right"><div className="story-imgs">
          <img className="main-img" src={dish.img} alt={dish.name[lang]} />
          <div className="badges" style={{ top: 18 }}>
            {dish.tags.map((tag) => <span key={tag} className={`badge ${tag === "chef" ? "silver" : tag === "spicy" ? "hot" : ""}`}>{plainTag(t.tags[tag])}</span>)}
          </div>
        </div></Reveal>
        <Reveal variant="from-left"><div>
          <span className="eyebrow">{t.cats[dish.cat]}</span>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", margin: "10px 0" }}>{dish.name[lang]}</h2>
          <p>{dish.desc[lang]}</p>
          <p className="ingredients">{t.ingredients}: {dish.ing[lang]}</p>
          <div className="dish-meta">
            <span>{dish.rating.toFixed(1)} / 5</span><span> {dish.mins} {t.mins}</span><span> {dish.kcal} {t.kcal}</span>
            <span className="price">{money(dish.price)} <small>{t.perDish}</small></span>
          </div>
          {dish.doneness && <div className="opt-group"><h4>{t.doneness}</h4>
            <div className="opt-row">{t.donenessOpts.map((d, i) =>
              <button key={d} className={`chip ${doneness === i ? "active" : ""}`} onClick={() => setDoneness(i)}>{d}</button>)}</div></div>}
          <div className="opt-group"><h4>{t.extras}</h4>
            {EXTRAS.map((e) => <label className="check-row" key={e.key}>
              <span className="lbl"><input type="checkbox" checked={extras.includes(e.key)}
                onChange={() => toggle(extras, setExtras, e.key)} />{e.name[lang]}</span>
              <b style={{ color: "var(--rose-soft)" }}>+{money(e.price)}</b></label>)}
          </div>
          <div className="opt-group"><h4>{t.removals}</h4>
            <div className="opt-row">{REMOVALS.map((r) =>
              <button key={r.key} className={`chip ${removals.includes(r.key) ? "active" : ""}`}
                onClick={() => toggle(removals, setRemovals, r.key)}>{r.name[lang]}</button>)}</div></div>
          <div className="field" style={{ marginBottom: 22 }}>
            <label>{t.kitchenNote}</label>
            <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.kitchenNotePh} />
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <span className="qty">
              <button aria-label="-" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <b style={{ minWidth: 22, textAlign: "center" }}>{qty}</b>
              <button aria-label="+" onClick={() => setQty(Math.min(20, qty + 1))}>+</button>
            </span>
            <button className="btn btn-primary" style={{ flex: 1, minWidth: 200 }} onClick={() => add(true)}>
              {t.addToCart(money(unit * qty))}</button>
            <button className="icon-btn" aria-label={t.favTitle} onClick={() => toggleFav(dish)}>
              <svg className="svg-ico" viewBox="0 0 24 24" fill={favs.includes(dish.id)?"currentColor":"none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 20s-7-4.6-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.4-9 9-9 9z"/></svg></button>
          </div>
        </div></Reveal>
      </div>
      {related.length > 0 && <>
        <Reveal><div className="sec-head" style={{ marginTop: 80 }}>
          <span className="eyebrow">{t.cats[dish.cat]}</span><h2>{t.related}</h2></div></Reveal>
        <div className="dishes">{related.map((d, i) => <DishCard key={d.id} d={d} i={i} />)}</div>
      </>}
    </div></section>
  </>;
}
