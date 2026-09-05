import { Suspense } from "react";
import { PaymentResultView } from "@/features/payments/components/PaymentResultView";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";

function PaymentResultPageContent() {
  return (
    <PublicSiteLayout>
      <PaymentResultView />
    </PublicSiteLayout>
  );
}

export default function PaymentResultPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f7fff3]" />}>
      <PaymentResultPageContent />
    </Suspense>
  );
}
