
import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const GrowlioPage = lazy(() => import("@/components/templates/smm-agency-landing-page-growlio/GrowlioPage"));

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://adnestbd.com/" },
    ],
    meta: [
      {
        title: "Digital Marketing Agency in Bangladesh | AdNest",
      },
      {
        name: "description",
        content:
          "AdNest is a digital marketing agency in Bangladesh offering social media marketing, website development, and AI automation to help businesses grow.",
      },
      {
        property: "og:title",
        content: "Digital Marketing Agency in Bangladesh | AdNest",
      },
      {
        property: "og:description",
        content:
          "Grow your business with AdNest through strategic digital marketing, professional website development, and AI-powered business automation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "AdNest" },
      { property: "og:url", content: "https://adnestbd.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Digital Marketing Agency in Bangladesh | AdNest",
      },
      {
        name: "twitter:description",
        content:
          "Digital marketing, website development, and AI automation services to help your business grow with AdNest.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ClientOnly fallback={<div className="growlio-loading">AdNest</div>}>
      <Suspense fallback={<div className="growlio-loading">AdNest</div>}>
        <GrowlioPage />
      </Suspense>
    </ClientOnly>
  );
}
