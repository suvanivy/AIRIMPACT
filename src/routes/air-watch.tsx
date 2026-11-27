import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/bf/primitives";


export const Route = createFileRoute("/air-watch")({
  head: () => ({ meta: [{ title: "Air Watch — BREATHE FORWARD" }, { name: "description", content: "Air Watch on BREATHE FORWARD." }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Air Watch" title="Air Watch">This page is being finished.</PageIntro>
      
    </>
  );
}
