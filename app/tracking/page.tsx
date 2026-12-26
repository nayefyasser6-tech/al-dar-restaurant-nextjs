"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useStore, PageHead, TrackingView } from "../lib";
function Inner() {
  const { t } = useStore();
  const id = useSearchParams().get("id");
  return <>
    <PageHead eyebrow={t.dashEyebrow} title={t.trackTitle} />
    <section style={{ paddingTop: 10 }}><div className="wrap"><TrackingView id={id} /></div></section>
  </>;
}
export default function TrackingPage() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
