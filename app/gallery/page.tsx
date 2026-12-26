"use client";
import { useStore, PageHead, GalleryGrid } from "../lib";
export default function GalleryPage() {
  const { t } = useStore();
  return <>
    <PageHead eyebrow={t.galleryEyebrow} title={t.galleryTitle} text={t.galleryText} />
    <section style={{ paddingTop: 10 }}><div className="wrap"><GalleryGrid /></div></section>
  </>;
}
