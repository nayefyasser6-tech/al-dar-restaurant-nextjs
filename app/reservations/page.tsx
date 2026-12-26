"use client";
import { useStore, PageHead, Reveal, ReservationForm } from "../lib";
export default function ReservationsPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.reserveEyebrow} title={t.reserveTitle} text={t.reserveText} />
    <section style={{ paddingTop: 10 }}><div className="wrap">
      <Reveal variant="zoom"><ReservationForm /></Reveal>
    </div></section>
  </>;
}
