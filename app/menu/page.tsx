"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStore, PageHead, Reveal, DishCard, DISHES, CATS, CatKey, TagKey } from "../lib";

function MenuInner() {
  const { t } = useStore();
  const param = useSearchParams().get("cat");
  const initial: CatKey | "all" = CATS.includes(param as CatKey) ? (param as CatKey) : "all";
  const [cat, setCat] = useState<CatKey | "all">(initial);
  const [tag, setTag] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const dishes = useMemo(() => {
    let list = cat === "all" ? [...DISHES] : DISHES.filter((d) => d.cat === cat);
    if (tag !== "all") list = list.filter((d) => d.tags.includes(tag as TagKey));
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((d) =>
      (d.name.en + d.name.ar + d.desc.en + d.desc.ar + d.ing.en + d.ing.ar).toLowerCase().includes(q));
    if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [cat, tag, query, sort]);
  return <>
    <PageHead eyebrow={t.menuEyebrow} title={t.menuTitle} text={t.menuText} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      <Reveal variant="zoom"><div className="menu-tools">
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={cat === "all"}
            className={`tab ${cat === "all" ? "active" : ""}`} onClick={() => setCat("all")}>{t.allDishes}</button>
          {CATS.map((c) => <button key={c} role="tab" aria-selected={cat === c}
            className={`tab ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{t.cats[c]}</button>)}
        </div>
        <div className="tools-row">
          <label className="search-box">🔍<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPh} /></label>
          {["all", "popular", "spicy", "veg", "chef"].map((x) =>
            <button key={x} className={`chip ${tag === x ? "active" : ""}`} onClick={() => setTag(x)}>
              {x === "all" ? t.all : t.tags[x as TagKey]}</button>)}
          <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            <option value="featured">{t.sort.featured}</option>
            <option value="rating">{t.sort.rating}</option>
            <option value="asc">{t.sort.asc}</option>
            <option value="desc">{t.sort.desc}</option>
          </select>
        </div>
      </div></Reveal>
      {dishes.length === 0
        ? <div className="empty"><div className="big">🍽️</div><h3>{t.noDishes}</h3><p>{t.noDishesText}</p>
            <button className="btn btn-primary" onClick={() => { setQuery(""); setTag("all"); setCat("all"); }}>{t.resetFilters}</button></div>
        : <div className="dishes">{dishes.map((d, i) => <DishCard key={d.id} d={d} i={i} />)}</div>}
    </div></section>
  </>;
}
export default function MenuPage() {
  return <Suspense fallback={null}><MenuInner /></Suspense>;
}
