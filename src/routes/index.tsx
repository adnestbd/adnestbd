import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const GrowlioPage = lazy(() => import("@/components/templates/smm-agency-landing-page-growlio/GrowlioPage"));

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AdNest — Social Media Marketing Agency" },
      { name: "description", content: "Creative content, smart social strategies, and performance-driven campaigns to grow your brand." },
      { property: "og:title", content: "Growlio — Social Media Marketing Agency" },
      { property: "og:description", content: "Turn social media into real business growth with Growlio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
