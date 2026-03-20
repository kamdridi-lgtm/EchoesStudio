import { Suspense } from "react";
import GeneratorPage from "../../components/generator-page";

export default function GeneratorRoute() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-aura" />}>
      <GeneratorPage />
    </Suspense>
  );
}
