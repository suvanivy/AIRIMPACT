import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/bf/primitives";


export const Route = createFileRoute("/leaderboard")({
  head: () => ({ meta: [{ title: "Leaderboard — BREATHE FORWARD" }, { name: "description", content: "Leaderboard on BREATHE FORWARD." }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Leaderboard" title="Leaderboard">This page is being finished.</PageIntro>
      
    </>
  );
}
