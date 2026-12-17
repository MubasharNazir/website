import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Placeholder from "@/components/Placeholder";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Iqra, PharmD, for pharmacy questions or marketing inquiries. One inbox, two areas of expertise.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Iqra, PharmD",
    description:
      "Get in touch with Iqra, PharmD, for pharmacy questions or marketing inquiries. One inbox, two areas of expertise.",
    url: "/contact",
    images: ["/opengraph-image"],
  },
};

export default function ContactPage() {
  return (
    <section className="hero-wash">
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-pine"><span className="h-px w-6 bg-amber" />Contact</p>
        <h1 className="mt-4 max-w-3xl font-display text-[2.6rem] font-normal leading-[1.05] tracking-[-0.02em] text-pine-dark sm:text-6xl">
          Say hello, either way
        </h1>
        <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-ink-soft">
          Pharmacy question, marketing inquiry, or just not sure who to ask —
          the form below reaches Iqra directly.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="space-y-6">
          <div className="rounded-3xl border border-line bg-white p-7">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 text-pine" />
              <div>
                <p className="font-body text-sm font-semibold text-ink">
                  Pharmacy address
                </p>
                <p className="mt-1 font-body text-sm text-ink-soft">
                  <Placeholder>Add street address, city, state, ZIP</Placeholder>
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3">
              <Phone size={18} className="mt-0.5 text-pine" />
              <div>
                <p className="font-body text-sm font-semibold text-ink">Phone</p>
                <p className="mt-1 font-body text-sm text-ink-soft">
                  <Placeholder>Add pharmacy phone number</Placeholder>
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3">
              <Mail size={18} className="mt-0.5 text-pine" />
              <div>
                <p className="font-body text-sm font-semibold text-ink">Email</p>
                <p className="mt-1 font-body text-sm text-ink-soft">
                  <Placeholder>Add business email address</Placeholder>
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3">
              <Clock size={18} className="mt-0.5 text-pine" />
              <div>
                <p className="font-body text-sm font-semibold text-ink">Hours</p>
                <p className="mt-1 font-body text-sm text-ink-soft">
                  <Placeholder>Add weekly hours</Placeholder>
                </p>
              </div>
            </div>
          </div>

          {/* TODO: once the address is final, swap this for a Google Maps embed */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/medicine-packs.jpg"
              alt="Assorted medicine packs"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-dark/80 via-pine-dark/10 to-transparent" />
            <p className="absolute bottom-5 left-6 right-6 font-display text-xl text-cream">
              Prescriptions, questions, or a new brand —{" "}
              <span className="italic text-amber-light">start here.</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
    </section>
  );
}
