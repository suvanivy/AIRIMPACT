import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/bf/primitives";
import { LogoUploader } from "@/components/bf/brand";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — BREATHE FORWARD" }, { name: "description", content: "Profile on BREATHE FORWARD." }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Profile" title="Profile">This page is being finished.</PageIntro>
      <section className="mx-auto max-w-3xl px-5 py-12"><h2 className="mb-4 text-2xl font-semibold">Brand logo</h2><LogoUploader /></section>
    </>
  );
}
