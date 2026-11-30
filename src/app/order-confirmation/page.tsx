import { Suspense } from "react";
import OrderConfirmation from "@/components/OrderConfirmation";

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF8F0]" />}>
      <OrderConfirmation />
    </Suspense>
  );
}
