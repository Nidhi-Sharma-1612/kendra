import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarDays, Check, Info, Mail, MessageSquare, Phone } from "lucide-react";
import { site } from "@/data/site";
import { specials, type Special } from "@/data/specials";
import { Reveal } from "@/components/ui/Reveal";
import { BookDirect } from "@/components/home/BookDirect";
import { getPageSections, img, str } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Specials",
  description:
    "A private Smoky Mountain elopement with a five-night stay, a midweek escape of 4 nights for $499, and a week in the wilderness: stay 7 nights, pay for 6.",
};

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`label flex items-center gap-3 ${dark ? "text-blossom-300" : "text-sage-700"}`}>
      <span className={`h-px w-8 ${dark ? "bg-blossom-300/60" : "bg-sage-500/60"}`} aria-hidden /> {children}
    </p>
  );
}

const pill = "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition";
const primary = `${pill} bg-heather-900 text-paper hover:bg-heather-700`;
const secondary = `${pill} border border-heather-700/25 text-heather-900 hover:border-heather-700/50`;

/** The buttons for each special, matching how it's booked. */
function Actions({ cta }: { cta: Special["cta"] }) {
  if (cta === "inquire") {
    return (
      <>
        <Link href="/contact" className="group inline-flex items-center gap-3 rounded-full bg-heather-900 py-2 pr-2 pl-6 text-sm font-semibold text-paper transition hover:bg-heather-700">
          Ask about ceremony availability
          <span className="grid size-9 place-items-center rounded-full bg-paper text-heather-900 transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
        <a href={site.phoneHref} className={secondary}>
          <Phone className="size-4" aria-hidden /> Call or text {site.phone}
        </a>
      </>
    );
  }
  if (cta === "book-then-call") {
    // Book online first, then call or text so the owner can apply the free night.
    return (
      <>
        <Link href="/cabins" className="group inline-flex items-center gap-3 rounded-full bg-heather-900 py-2 pr-2 pl-6 text-sm font-semibold text-paper transition hover:bg-heather-700">
          <CalendarDays className="size-4" aria-hidden /> Find your week
          <span className="grid size-9 place-items-center rounded-full bg-paper text-heather-900 transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
        <a href={site.phoneHref} className={secondary}>
          <Phone className="size-4" aria-hidden /> Then call or text {site.phone}
        </a>
      </>
    );
  }
  return (
    <>
      <a href={site.phoneHref} className={primary}>
        <Phone className="size-4" aria-hidden /> Call {site.phone}
      </a>
      <a href={site.smsHref} className={secondary}>
        <MessageSquare className="size-4" aria-hidden /> Text us
      </a>
    </>
  );
}

/** One special: photo on one side, the owner's copy on the other (sides alternate). */
function SpecialSection({ s, i }: { s: Special; i: number }) {
  const tinted = i % 2 === 1;
  return (
    <section id={s.id} className={`scroll-mt-24 ${tinted ? "border-y border-vellum bg-paper-deep/60" : ""}`}>
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-20 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-14 lg:py-28">
        {/* Photo: stays in view beside the longer copy on desktop */}
        <Reveal className={`lg:sticky lg:top-28 ${i % 2 ? "lg:order-2" : ""}`}>
          <figure className="relative isolate aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-heather-950 ring-1 ring-vellum lg:aspect-[4/5]">
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="-z-10 object-cover" style={s.image.position ? { objectPosition: s.image.position } : undefined} />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(42_32_48/0.65),transparent_45%)]" aria-hidden />
            {/* Price on a frosted panel */}
            <figcaption className="absolute top-3 left-3 rounded-[1.25rem] border border-paper/15 bg-heather-950/55 px-4 py-2.5 text-paper backdrop-blur-md lg:top-auto lg:bottom-4 lg:left-4 lg:px-5 lg:py-3">
              <span className="block font-display text-3xl leading-none lg:text-4xl">{s.price.value}</span>
              <span className="mt-1 block text-xs text-paper/75">{s.price.label}</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] font-medium text-heather-900 sm:text-6xl lg:text-[3.4rem]">
            {s.title}
            <em className="block text-blossom-500">{s.accent}</em>
          </h2>
          {s.subtitle && <p className="label mt-5 text-heather-700">{s.subtitle}</p>}
          <p className="mt-5 font-display text-2xl leading-snug text-heather-900 italic">{s.tagline}</p>

          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-600">
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {s.includes && (
            <div className="mt-7">
              <p className="font-semibold text-heather-900">{s.includes.heading}</p>
              <ul className="mt-4 divide-y divide-vellum border-y border-vellum">
                {s.includes.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-3 text-heather-900">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-blossom-100 text-blossom-500">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 border-l-2 border-blossom-300 pl-5">
            <p className="font-display text-xl leading-snug text-heather-900 italic">{s.closing}</p>
            {s.signoff && <p className="mt-3 font-display text-xl leading-snug text-blossom-500 italic">{s.signoff}</p>}
          </div>

          {s.howToBook && (
            <p className="mt-7 flex items-start gap-3 rounded-[1.25rem] bg-blossom-100 p-4 text-sm leading-relaxed text-heather-900">
              <Info className="mt-0.5 size-4 shrink-0 text-blossom-500" aria-hidden />
              <span>
                <span className="font-semibold">How to book: </span>
                {s.howToBook}
              </span>
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Actions cta={s.cta} />
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink-400">{s.terms}</p>
        </Reveal>
      </div>
    </section>
  );
}

// Re-render at most hourly: picks up admin-panel edits without fetching on every request.
export const revalidate = 3600;

export default async function SpecialsPage() {
  const sections = await getPageSections("specials");
  const hero = sections.hero ?? {};
  const helpCard = sections.helpCard ?? {};

  return (
    <>
      {/* Hero: full-bleed photo, heading bottom-left */}
      <section className="relative isolate flex min-h-[62svh] items-end">
        <div className="absolute inset-0 -z-10 overflow-hidden bg-heather-950">
          <Image src={img(hero, "image", "/images/passion-flower/02.jpg")} alt="A cabin bed facing a lit stone fireplace, with a heart-shaped jacuzzi beside it" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-heather-950/40" aria-hidden />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(42_32_48/0.85),transparent_65%)]" aria-hidden />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(42_32_48/0.6),transparent_65%)]" aria-hidden />
        </div>
        <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-12 text-paper sm:px-10 sm:pb-16 lg:px-14">
          <div className="rise max-w-3xl">
            <Eyebrow dark>Specials</Eyebrow>
            <h1 className="mt-5 font-display text-5xl leading-[1] font-medium text-balance sm:text-7xl">
              {str(hero, "title", "Stay a little longer,")}
              <em className="block text-blossom-300">{str(hero, "accent", "slow down a little more.")}</em>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/80">
              {str(hero, "intro", "A private elopement in the Smokies, a quiet midweek escape, or a full week in the woods.")}
            </p>
          </div>
        </div>
      </section>

      {/* Quick links: the three specials at a glance */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-10 lg:px-14">
        <ul className="grid gap-3 md:grid-cols-3">
          {specials.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="group flex h-full items-center justify-between gap-4 rounded-[1.5rem] border border-vellum bg-paper-deep/60 px-6 py-5 transition hover:border-heather-700/40">
                <span>
                  <span className="label block !text-[0.62rem] text-sage-700">{s.eyebrow}</span>
                  <span className="mt-1.5 block font-display text-xl leading-tight text-heather-900">{s.short}</span>
                  <span className="mt-1 block text-sm text-ink-600">
                    <span className="font-semibold text-blossom-500">{s.price.value}</span> · {s.price.label}
                  </span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-heather-900 transition-transform group-hover:translate-y-0.5">
                  <ArrowDown className="size-4" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {specials.map((s, i) => (
        <SpecialSection key={s.id} s={s} i={i} />
      ))}

      {/* Questions about a special */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-5 rounded-[1.75rem] border border-vellum bg-paper-deep/60 p-7 sm:p-9 md:flex-row md:items-center md:justify-between">
          <h2 className="font-display text-3xl leading-tight font-medium text-heather-900 sm:text-4xl">
            {str(helpCard, "heading", "Questions about a special?")} <em className="text-blossom-500">{str(helpCard, "accent", "Just ask.")}</em>
          </h2>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={site.phoneHref} className={primary}>
              <Phone className="size-4" aria-hidden /> Call or text {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className={secondary}>
              <Mail className="size-4" aria-hidden /> Email
            </a>
          </div>
        </div>
      </section>

      <BookDirect />
    </>
  );
}
