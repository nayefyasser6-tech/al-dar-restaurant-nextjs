"use client";
import { useStore, PageHead, CheckoutForm } from "../lib";
export default function CheckoutPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.cartTitle} title={t.checkoutTitle} />
    <section style={{ paddingTop: 10 }}><div className="wrap"><CheckoutForm /></div></section>
  </>;
}
