import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Placeholder from "@/components/Placeholder";
import { StaggerContainer, StaggerItem } from "@/components/StaggerGrid";
import {
  Pill,
  Syringe,
  ClipboardList,
  FlaskConical,
  Repeat,
  HeartPulse,
  ArrowRightLeft,
  PackageSearch,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Pharmacy Services",
  description:
    "Prescription filling and refills, medication therapy management, immunizations, compounding, health screenings and OTC consultations with Iqra, PharmD.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Pharmacy Services | Iqra, PharmD",
    description:
      "Prescription filling and refills, medication therapy management, immunizations, compounding, health screenings and OTC consultations with Iqra, PharmD.",
    url: "/services",
    images: ["/opengraph-image"],
  },
};

const services = [
  {
    icon: Pill,
    title: "Prescription filling & refills",
    body: "Fast, accurate filling of new prescriptions and refills, with counseling available every time.",
  },
  {
    icon: ClipboardList,
    title: "Medication therapy management",
    body: "A full review of everything you're taking, to catch interactions, duplications, or things that may no longer be needed.",
  },
  {
    icon: Syringe,
    title: "Immunizations & vaccinations",
    body: "Flu, shingles, and other routine vaccinations administered on a walk-in or scheduled basis.",
  },
  {
    icon: Repeat,
    title: "Medication synchronization",
    body: "All of your refills lined up to the same pickup date, so managing multiple medications takes one trip, not five.",
  },
  {
    icon: FlaskConical,
    title: "Compounding",
    body: "Custom-prepared medications for patients who need a different strength, form, or formulation than what's commercially available.",
  },
  {
    icon: HeartPulse,
    title: "Health screenings",
    body: "Blood pressure checks and other basic screenings, with guidance on when it's worth following up with your doctor.",
  },
  {
    icon: ArrowRightLeft,
    title: "Prescription transfers",
    body: "Moving your prescriptions over from another pharmacy, handled directly so you don't have to be the go-between.",
  },
  {
    icon: PackageSearch,
    title: "Over-the-counter consultations",
    body: "Help choosing the right OTC product for symptoms you're dealing with, and whether it's safe alongside what you're already taking.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="hero-wash">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-pine"><span className="h-px w-6 bg-amber" />Pharmacy services</p>
          <h1 className="mt-4 max-w-2xl font-display text-[2.6rem] font-normal leading-[1.05] tracking-[-0.02em] text-pine-dark sm:text-6xl">
            Everyday pharmacy care, done properly
          </h1>
          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-ink-soft">
            <Placeholder>
              Replace with a short intro describing your pharmacy&apos;s specific
              focus, patient population, or what makes your counter
              different.
            </Placeholder>
          </p>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] bg-white shadow-[0_40px_80px_-40px_rgba(22,36,31,0.45)] ring-8 ring-white">
            <Image
              src="/images/pharmacist-at-work.jpg"
              alt="Pharmacist in a white coat selecting medication from pharmacy shelves"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-[45%_center]"
            />
          </div>
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(22,36,31,0.4)]">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-light text-pine-dark">
              <Pill size={18} />
            </span>
            <p className="font-body text-sm font-bold text-pine-dark">8 pharmacy services</p>
          </div>
        </Reveal>
        </div>
      </section>

      <section className="pb-20 pt-4">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="h-full card-lift rounded-3xl border border-line bg-white p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-sage-light text-pine-dark">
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

      {/* Practical info */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Practical details" title="Hours, location & licensing" />
          </Reveal>

          <Reveal delay={0.1} className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-line bg-white p-7">
              <h3 className="font-display text-lg text-pine-dark">Hours</h3>
              <ul className="mt-4 space-y-2 font-body text-sm text-ink-soft">
                <li className="flex justify-between">
                  <span>Mon – Fri</span>
                  <Placeholder>Add hours</Placeholder>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <Placeholder>Add hours</Placeholder>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <Placeholder>Add hours</Placeholder>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-white p-7">
              <h3 className="font-display text-lg text-pine-dark">Location</h3>
              <p className="mt-4 font-body text-sm text-ink-soft">
                <Placeholder>Add full pharmacy address</Placeholder>
              </p>
              <p className="mt-3 font-body text-sm text-ink-soft">
                <Placeholder>Add parking / accessibility notes if relevant</Placeholder>
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-white p-7">
              <h3 className="font-display text-lg text-pine-dark">
                Licensing & insurance
              </h3>
              <p className="mt-4 font-body text-sm text-ink-soft">
                State license: <Placeholder>Add license number</Placeholder>
              </p>
              <p className="mt-3 font-body text-sm text-ink-soft">
                <Placeholder>List accepted insurance providers</Placeholder>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
