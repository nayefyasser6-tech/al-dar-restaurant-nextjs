"use client";
import Link from "next/link";
import { useStore, PageHead, DishCard, DISHES } from "../lib";
export default function FavouritesPage() {
  const { t, favs } = useStore();
  const list = DISHES.filter((d) => favs.includes(d.id));
  return <>
    <PageHead eyebrow={t.favTitle} title={t.favPageTitle} text={t.favPageText} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      {list.length === 0
        ? <div className="empty"><div className="big">🤍</div><h3>{t.favEmpty}</h3>
            <Link className="btn btn-primary" href="/menu">{t.browseMenu}</Link></div>
        : <div className="dishes">{list.map((d, i) => <DishCard key={d.id} d={d} i={i} />)}</div>}
    </div></section>
  </>;
}
