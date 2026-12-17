import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/StaggerGrid";
import { ShieldCheck, MessageCircle, HeartHandshake, Pill, Megaphone, ArrowUpRight } from "lucide-react";

const practices = [
  {
    icon: Pill,
    tag: "Rx",
    tone: "pine",
    image: "/images/pharmacy-flatlay.jpg",
    alt: "Stethoscope, pill organiser and medication on a white surface",
    title: "Pharmacy care",
    body: "Prescription filling, medication reviews, immunizations, and one-on-one consultations — the everyday work of keeping people well.",
    href: "/services",
    cta: "See pharmacy services",
  },
  {
    icon: Megaphone,
    tag: "PR",
    tone: "amber",
    image: "/images/marketing-analytics.jpg",
    alt: "Laptop showing a marketing analytics dashboard",
    title: "Marketing services",
    body: "Brand strategy, content, and campaigns for healthcare practices and small businesses that want to sound as trustworthy as they are.",
    href: "/marketing-services",
    cta: "See marketing services",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Evidence-based, always",
    body: "Every recommendation — clinical or creative — is grounded in something you can check, not a guess dressed up as advice.",
  },
  {
    icon: MessageCircle,
    title: "Plain-language communication",
    body: "Whether it's a medication label or a marketing plan, Iqra explains things the way she'd want them explained to her.",
  },
  {
    icon: HeartHandshake,
    title: "Personal attention",
    body: "Small enough that you talk to Iqra directly, both behind the counter and in your inbox.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Two practices */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Two practices"
              title="One standard of care and clarity"
              description="Iqra didn't choose between medicine and messaging — she found that the same habits of mind make her good at both."
            />
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
            {practices.map(({ icon: Icon, tone, image, alt, title, body, href, cta }) => (
              <StaggerItem key={title}>
                <Link
                  href={href}
                  className="card-lift group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 768px) 45vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
                  </div>
                  <div className="relative flex flex-1 flex-col justify-between p-8 pt-2 sm:px-10 sm:pb-10">
                  <div className="relative">
                    <div
                      className={`-mt-10 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ring-4 ring-white ${
                        tone === "pine" ? "bg-pine text-cream" : "bg-amber text-cream"
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-6 font-display text-3xl text-pine-dark">{title}</h3>
                    <p className="mt-3 max-w-md font-body text-[0.95rem] leading-relaxed text-ink-soft">
                      {body}
                    </p>
                  </div>
                  <span className="relative mt-8 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-pine-dark">
                    {cta}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Why people stick around"
              title="What patients and clients both say"
            />
          </Reveal>

          <StaggerContainer className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="card-lift h-full rounded-3xl border border-line bg-white p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-light text-pine-dark">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 font-display text-xl text-pine-dark">{title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA banner */}
      <section className="px-5 pb-24 sm:px-8">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-pine px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pine-light/60 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-amber/30 blur-3xl"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-normal leading-tight text-cream sm:text-5xl">
              A question about your medication — <span className="accent-italic text-amber-light">or your marketing?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg font-body text-base text-cream/75">
              One inbox, two areas of expertise. Reach out and Iqra will point
              you the right way.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-amber px-8 py-4 font-body text-sm font-semibold text-pine-dark shadow-[0_12px_30px_-10px_rgba(217,140,61,0.8)] transition-all hover:-translate-y-0.5 hover:bg-amber-light"
            >
              Get in touch
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
