"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore, PageHead, Reveal, CartItems, Totals, ModeSeg, money } from "../lib";
export default function CartPage() {
  const { t, cart, subtotal } = useStore();
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  return <>
    <PageHead eyebrow={t.cartTitle} title={t.cartPageTitle} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      {cart.length === 0 ? <Reveal variant="zoom"><CartItems /></Reveal> :
      <div className="dash-grid">
        <Reveal variant="from-right"><div className="dash-card">
          <h3>{t.cartTitle}</h3><p className="sub">{t.orderSummary}</p>
          <CartItems />
        </div></Reveal>
        <Reveal variant="from-left"><div className="dash-card">
          <h3>{t.orderSummary}</h3><p className="sub">{t.grandTotal}</p>
          <ModeSeg mode={mode} setMode={setMode} />
          {mode === "delivery" && <div className="free-bar">
            <p>{subtotal >= 60 ? t.freeDel : t.addForFree(money(60 - subtotal))}</p>
            <div className="progress"><i style={{ width: `${Math.min(100, (subtotal / 60) * 100)}%` }} /></div>
          </div>}
          <Totals mode={mode} />
          <Link className="btn btn-primary" style={{ width: "100%", marginTop: 16 }} href="/checkout">{t.toCheckout}</Link>
          <Link className="btn btn-ghost" style={{ width: "100%", marginTop: 10 }} href="/menu">{t.continueMenu}</Link>
        </div></Reveal>
      </div>}
    </div></section>
  </>;
}
