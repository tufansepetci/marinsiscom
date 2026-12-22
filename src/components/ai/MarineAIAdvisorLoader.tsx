"use client";

import dynamic from "next/dynamic";

const MarineAIAdvisor = dynamic(
  () => import("./MarineAIAdvisor").then((m) => m.MarineAIAdvisor),
  { ssr: false }
);

export function MarineAIAdvisorLoader() {
  return <MarineAIAdvisor />;
}
