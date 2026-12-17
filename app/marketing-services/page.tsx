import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Placeholder from "@/components/Placeholder";
import { StaggerContainer, StaggerItem } from "@/components/StaggerGrid";
import {
  Compass,
  PenLine,
  Share2,
  Mail,
  Search,
  ShieldCheck,
  LayoutTemplate,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Marketing Services",
  description:
    "Healthcare-aware marketing from a pharmacist: brand strategy, content, social media, email, local SEO and website copy for clinics, pharmacies and small businesses.",
  alternates: { canonical: "/marketing-services" },
  openGraph: {
    title: "Marketing Services | Iqra, PharmD",
    description:
      "Healthcare-aware marketing from a pharmacist: brand strategy, content, social media, email, local SEO and website copy for clinics, pharmacies and small businesses.",
    url: "/marketing-services",
    images: ["/opengraph-image"],
  },
};

const services = [
  {
    icon: Compass,
    title: "Brand strategy & positioning",
    body: "Getting clear on who you serve and why they should pick you, before a single post gets written.",
  },
  {
    icon: PenLine,
    title: "Content creation",
    body: "Blog posts, captions, and newsletters written in a voice that sounds like a person, not a press release.",
  },
  {
    icon: Share2,
    title: "Social media management",
    body: "A posting calendar, on-brand visuals, and captions that actually say something — planned and scheduled for you.",
  },
  {
    icon: Mail,
    title: "Email marketing",
    body: "Welcome sequences, newsletters, and promotions that people open instead of archive.",
  },
  {
    icon: Search,
    title: "Local SEO",
    body: "Showing up when someone nearby searches for what you do — Google Business Profile, listings, and on-page basics.",
  },
  {
    icon: ShieldCheck,
    title: "Healthcare-aware marketing",
    body: "Messaging built with a pharmacist's understanding of what healthcare brands can and can't claim.",
  },
  {
    icon: LayoutTemplate,
    title: "Website copy & landing pages",
    body: "Clear, conversion-minded copy for the pages that turn visitors into calls, bookings, or patients.",
  },
  {
    icon: Star,
    title: "Reputation & review management",
    body: "A simple system for asking happy customers for reviews, and responding to the ones that need a human touch.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery call",
    body: "A no-pressure conversation about your business, your audience, and what's not working yet.",
  },
  {
    step: "02",
    title: "Strategy & plan",
    body: "A written plan covering channels, messaging, and a realistic timeline — reviewed with you before anything ships.",
  },
  {
    step: "03",
    title: "Execution",
    body: "Content gets written, scheduled, and published, with regular check-ins so nothing goes out unapproved.",
  },
  {
    step: "04",
    title: "Review & refine",
    body: "Monthly reporting on what's working, and adjustments to the plan based on real results, not guesses.",
  },
];

const packages = [
  {
    name: "Starter",
    price: "Add price",
    body: "Best for solo practices getting their first real marketing plan in place.",
    features: ["Brand & messaging audit", "Monthly content calendar", "Social media setup"],
  },
  {
    name: "Growth",
    price: "Add price",
    body: "For practices ready for consistent, managed marketing across channels.",
    features: ["Everything in Starter", "Social media management", "Monthly email newsletter"],
  },
  {
    name: "Partner",
    price: "Add price",
    body: "Ongoing, hands-on marketing support across your whole practice.",
    features: ["Everything in Growth", "Local SEO management", "Quarterly strategy review"],
  },
];

export default function MarketingServicesPage() {
  return (
    <>
      <section className="hero-wash">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-amber-dark"><span className="h-px w-6 bg-amber" />Marketing services</p>
          <h1 className="mt-4 max-w-2xl font-display text-[2.6rem] font-normal leading-[1.05] tracking-[-0.02em] text-pine-dark sm:text-6xl">
            Marketing that sounds as trustworthy as your work already is
          </h1>
          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-ink-soft">
            Iqra works with a small number of clients at a time — mostly
            healthcare practices and local businesses that want marketing
            handled by someone who understands both the craft and the
            audience.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] bg-white shadow-[0_40px_80px_-40px_rgba(22,36,31,0.45)] ring-8 ring-white">
            <Image
              src="/images/marketing-strategy.jpg"
              alt="Desk with a marketing strategy page, marketing books, markers and a plant"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(22,36,31,0.4)]">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-light/60 text-amber-dark">
              <Compass size={18} />
            </span>
            <p className="font-body text-sm font-bold text-pine-dark">Strategy before posts</p>
          </div>
        </Reveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="pb-20 pt-4">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="h-full card-lift rounded-3xl border border-line bg-white p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-amber-light/60 text-amber-dark">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-snug text-pine-dark">
                    {title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">
                    {body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Process — a real sequence, so numbered markers earn their place */}
      <section className="bg-pine-dark py-16 text-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-amber-light"><span className="h-px w-6 bg-amber" />How it works</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Four steps, no surprises
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <StaggerItem key={p.step}>
                <p className="font-display text-3xl text-amber-light">{p.step}</p>
                <h3 className="mt-3 font-display text-lg">{p.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/75">
                  {p.body}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Packages"
              title="Pick a starting point"
              description="Every engagement gets tailored after the discovery call — these are starting points, not fixed menus."
            />
          </Reveal>

          <StaggerContainer className="mt-10 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <StaggerItem key={pkg.name}>
                <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-8">
                  <h3 className="font-display text-xl text-pine-dark">{pkg.name}</h3>
                  <p className="mt-1 font-body text-sm text-ink-soft">{pkg.body}</p>
                  <p className="mt-4 font-display text-2xl text-amber-dark">
                    <Placeholder>{pkg.price}</Placeholder>
                  </p>
                  <ul className="mt-5 space-y-2 font-body text-sm text-ink-soft">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="link-grow mt-6 inline-block font-body text-sm font-medium text-pine-dark"
                  >
                    Ask about this package →
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
