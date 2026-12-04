import { cabins } from "@/data/cabins";
import { getFromPrices } from "@/lib/webrez";
import { getPageSections, objList, str } from "@/lib/cms";
import { Hero, DEFAULT_SLIDES } from "@/components/home/Hero";
import { InsideEveryCabin } from "@/components/home/InsideEveryCabin";
import { CabinsShowcase } from "@/components/home/CabinsShowcase";
import { MadeForTwo } from "@/components/home/MadeForTwo";
import { RiverPath } from "@/components/home/RiverPath";
import { Explore } from "@/components/home/Explore";
import { GuestReviews } from "@/components/home/GuestReviews";
import { BookDirect } from "@/components/home/BookDirect";

export const revalidate = 3600;

/**
 * Homepage, top to bottom: full-bleed hero with search → inside every cabin (bento) → featured
 * cabins → made for two (heather band) → the River Path → explore the Smokies (with the latest guide
 * posts) → guest reviews (once there are real ones) → book direct.
 */
export default async function Home() {
  const [prices, sections] = await Promise.all([getFromPrices(cabins.map((c) => c.webrezId)), getPageSections("home")]);
  const hero = sections.hero ?? {};
  // The crossfade's CSS animation is built for exactly 4 slides (one 24s cycle, 25% each) — only
  // use the admin's slides if it's still 4, otherwise keep the default set rather than desync it.
  const slides = objList(hero, "slides", ["image", "alt"] as const, DEFAULT_SLIDES);

  return (
    <>
      <Hero
        heading1={str(hero, "heading1", "A Little Wild.")}
        heading2={str(hero, "heading2", "Wonderfully Secluded.")}
        tagline={str(
          hero,
          "tagline",
          "Twelve rustic cabins on a thirty-acre river preserve in the Smokies, designed and built for nature and romance.",
        )}
        slides={slides.length === 4 ? slides : DEFAULT_SLIDES}
      />
      <InsideEveryCabin />
      <CabinsShowcase cabins={cabins} prices={prices} />
      <MadeForTwo />
      <RiverPath />
      <Explore />
      <GuestReviews />
      <BookDirect />
    </>
  );
}
