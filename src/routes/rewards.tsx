import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/bf/primitives";


export const Route = createFileRoute("/rewards")({
  head: () => ({ meta: [{ title: "Rewards — BREATHE FORWARD" }, { name: "description", content: "Rewards on BREATHE FORWARD." }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Rewards" title="Rewards">This page is being finished.</PageIntro>
      
    </>
  );
}
