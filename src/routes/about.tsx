import { createFileRoute } from "@tanstack/react-router";
import { SimpleStaticPage } from "@/components/SimpleStaticPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — connectioncode.xyz" },
      { name: "description", content: "About connectioncode.xyz." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SimpleStaticPage title="About">
      <p>
        connectioncode.xyz is an AI gateway. One API, one credit balance, and access to 1,000+ models across
        chat, coding, image, video, and audio.
      </p>
      <p style={{ marginTop: 16 }}>
        This page is a placeholder. More about the company will go here.
      </p>
    </SimpleStaticPage>
  );
}
