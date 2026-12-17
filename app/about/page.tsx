import type { Metadata } from "next";
import Image from "next/image";
import { Stethoscope } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Placeholder from "@/components/Placeholder";
import { StaggerContainer, StaggerItem } from "@/components/StaggerGrid";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Iqra, PharmD — a licensed pharmacist and marketing consultant. Her background, credentials, and approach to patient care and brand work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Iqra, PharmD",
    description:
      "Meet Iqra, PharmD — a licensed pharmacist and marketing consultant. Her background, credentials, and approach to patient care and brand work.",
    url: "/about",
    images: ["/opengraph-image"],
  },
};

const pillars = [
  {
    title: "Listen first",
    body: "A consult or a client call starts the same way — by understanding what someone actually needs, not what's easiest to sell.",
  },
  {
    title: "Explain the why",
    body: "Whether it's how a medication works or why a campaign is structured a certain way, Iqra shows her reasoning instead of asking for blind trust.",
  },
  {
    title: "Follow through",
    body: "Refills get tracked. Campaigns get reported on. Nothing gets handed off and forgotten.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-wash">
        <Reveal className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
          <p className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-pine"><span className="h-px w-6 bg-amber" />About</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.6rem] font-normal leading-[1.05] tracking-[-0.02em] text-pine-dark sm:text-6xl">
            A pharmacist&apos;s attention to detail, applied to brands too
          </h1>
        </Reveal>
      </section>

      {/* Bio + photo placeholder */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <div className="relative mx-auto w-full max-w-sm lg:mx-0">
              {/* TODO: replace with a real headshot of Iqra (e.g. /images/iqra-headshot.jpg) */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-white shadow-[0_40px_80px_-40px_rgba(22,36,31,0.45)] ring-8 ring-white">
                <Image
                  src="/images/hero-health-marketing.jpg"
                  alt="Laptop beside a stethoscope — pharmacy and marketing work side by side"
                  fill
                  sizes="(min-width: 1024px) 40rem, 150vw"
                  className="origin-bottom scale-[1.45] object-cover object-[42%_100%]"
                />
              </div>
              <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(22,36,31,0.4)]">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-light text-pine-dark">
                  <Stethoscope size={18} />
                </span>
                <p className="font-body text-sm font-bold text-pine-dark">PharmD &amp; marketer</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 font-body text-base leading-relaxed text-ink-soft">
            <p>
              Iqra is a licensed pharmacist who has spent her career on the
              side of healthcare that talks to people directly — answering
              questions across the counter, catching interactions before
              they become problems, and making sure a prescription is
              actually understood, not just handed over.
            </p>
            <p>
              Along the way, she kept noticing the same gap outside the
              pharmacy: good businesses — especially healthcare and wellness
              practices — struggling to explain what they do in a way that
              builds trust instead of noise. So she started doing that work
              too, bringing the same evidence-first, plain-language habits
              to brand strategy, content, and campaigns.
            </p>
            <p>
              Today she splits her time between the two — still practicing
              as a pharmacist, and taking on a small number of marketing
              clients who want a straight answer more than a sales pitch.
            </p>
            <p>
              <Placeholder>
                Add more personal background here — hometown, what drew you
                to pharmacy, or a short story about a patient or client
                interaction that captures how you work.
              </Placeholder>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Credentials */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Credentials" title="Licensing & education" />
          </Reveal>

          <Reveal delay={0.1} className="mt-10 grid gap-6 sm:grid-cols-2">
            <dl className="space-y-5 rounded-3xl border border-line bg-white p-8 font-body text-sm">
              <div>
                <dt className="text-ink-soft">Doctor of Pharmacy (PharmD)</dt>
                <dd className="mt-1 font-medium text-pine-dark">
                  <Placeholder>Add school name and graduation year</Placeholder>
                </dd>
              </div>
              <div>
                <dt className="text-ink-soft">State pharmacy license</dt>
                <dd className="mt-1 font-medium text-pine-dark">
                  <Placeholder>Add license number and issuing state</Placeholder>
                </dd>
              </div>
              <div>
                <dt className="text-ink-soft">Board certifications</dt>
                <dd className="mt-1 font-medium text-pine-dark">
                  <Placeholder>e.g. Immunizing pharmacist certification, MTM certification</Placeholder>
                </dd>
              </div>
            </dl>

            <dl className="space-y-5 rounded-3xl border border-line bg-white p-8 font-body text-sm">
              <div>
                <dt className="text-ink-soft">Years in practice</dt>
                <dd className="mt-1 font-medium text-pine-dark">
                  <Placeholder>Add number of years</Placeholder>
                </dd>
              </div>
              <div>
                <dt className="text-ink-soft">Marketing background</dt>
                <dd className="mt-1 font-medium text-pine-dark">
                  <Placeholder>Add relevant marketing training, courses, or client experience</Placeholder>
                </dd>
              </div>
              <div>
                <dt className="text-ink-soft">Areas of focus</dt>
                <dd className="mt-1 font-medium text-pine-dark">
                  <Placeholder>e.g. independent pharmacies, wellness brands, local services</Placeholder>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Approach" title="How Iqra works, in either role" />
          </Reveal>

          <StaggerContainer className="mt-10 grid gap-8 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <p className="pill-divider" />
                <h3 className="mt-4 font-display text-lg text-pine-dark">
                  {pillar.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">
                  {pillar.body}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
