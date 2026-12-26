"use client";
import { useStore, PageHead, DashboardGrid } from "../lib";
export default function DashboardPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.dashEyebrow} title={t.dashTitle} text={t.dashText} />
    <section style={{ paddingTop: 10 }}><div className="wrap"><DashboardGrid /></div></section>
  </>;
}
