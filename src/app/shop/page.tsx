import { Suspense } from "react";
import ShopContent from "@/components/ShopContent";

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF8F0]" />}>
      <ShopContent />
    </Suspense>
  );
}
