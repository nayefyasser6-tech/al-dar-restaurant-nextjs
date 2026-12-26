import DishClient from "./DishClient";

export function generateStaticParams() {
  return Array.from({ length: 30 }, (_, i) => ({ id: String(i + 1) }));
}

export default function DishPage({ params }: { params: { id: string } }) {
  return <DishClient params={params} />;
}
