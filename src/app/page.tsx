import { Suspense } from "react";
import { WeddingInvitation } from "@/components/WeddingInvitation";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#261811]">
          <p className="font-script text-[40px] text-[#ecd7a7]">
            Tamerlan &amp; Anastasia
          </p>
        </div>
      }
    >
      <WeddingInvitation />
    </Suspense>
  );
}
