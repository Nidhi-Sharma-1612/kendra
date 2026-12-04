import type { Metadata } from "next";
import { site } from "@/data/site";
import { reviews } from "@/data/reviews";
import { ReviewsView } from "@/components/reviews/ReviewsView";
import { getPageSections, str } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Guest Reviews",
  description: `What guests say about their stays at ${site.name} on ${site.place}.`,
  // Hidden from search engines until there are real reviews to show.
  robots: reviews.length ? undefined : { index: false, follow: true },
};

// Re-render at most hourly: picks up admin-panel edits without fetching on every request.
export const revalidate = 3600;

export default async function ReviewsPage({ searchParams }: PageProps<"/reviews">) {
  const [{ cabin }, sections] = await Promise.all([searchParams, getPageSections("reviews")]);
  const hero = sections.hero ?? {};
  const emptyState = sections.emptyState ?? {};
  return (
    <ReviewsView
      reviews={reviews}
      cabinSlug={typeof cabin === "string" ? cabin : undefined}
      heroTitle={str(hero, "title", "In our guests'")}
      heroAccent={str(hero, "accent", "own words.")}
      emptyHeading={str(emptyState, "heading", "Guest reviews are on their way")}
      emptyBody={str(emptyState, "body", "Stayed with us? We'd love to hear how it went.")}
    />
  );
}
