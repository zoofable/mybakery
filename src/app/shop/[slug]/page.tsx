import { Suspense } from "react";
import ProductDetail from "@/components/ProductDetail";
import { products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

async function ProductDetailResolver({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF8F0]" />}>
      <ProductDetailResolver params={params} />
    </Suspense>
  );
}
