
import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const GrowlioPage = lazy(() => import("@/components/templates/smm-agency-landing-page-growlio/GrowlioPage"));

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://adnestbd.com/" },
    ],
    meta: [
      { title: "AdNest | Social Media Marketing Agency" },
      {
        name: "description",
        content:
          "AdNest helps businesses grow with creative social media marketing, strategic content, and performance-driven digital campaigns.",
      },
      { property: "og:title", content: "AdNest | Social Media Marketing Agency" },
      {
        property: "og:description",
        content:
          "Turn social media into real business growth with AdNest. Creative content, smart strategies, and digital marketing that delivers.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "AdNest" },
      { property: "og:url", content: "https://adnestbd.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AdNest | Social Media Marketing Agency" },
      {
        name: "twitter:description",
        content:
          "Creative content, smart strategies, and digital marketing that helps your business grow.",
      },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <ClientOnly fallback={<div className="growlio-loading">AdNest</div>}>
      <Suspense fallback={<div className="growlio-loading">AdNest</div>}>
        <GrowlioPage />
      </Suspense>
    </ClientOnly>
  );
}
