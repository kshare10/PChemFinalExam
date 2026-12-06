import { Suspense } from "react";
import { PChemStudio } from "@/components/PChemStudio";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--paper)]" />}>
      <PChemStudio />
    </Suspense>
  );
}
