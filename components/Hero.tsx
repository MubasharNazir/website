"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, FlaskConical, HeartHandshake } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

const highlights = [
  { icon: BadgeCheck, title: "Licensed PharmD", body: "Board-licensed pharmacist" },
  { icon: FlaskConical, title: "Evidence-based", body: "Clinical and creative work alike" },
  { icon: HeartHandshake, title: "1:1 attention", body: "You talk to Iqra directly" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint via-paper to-paper">
      {/* soft colour blooms */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-sage-light/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-amber-light/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Copy */}
          <div>
            <motion.p
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-xs font-semibold text-pine shadow-sm ring-1 ring-pine/10"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
              </span>
              Now accepting pharmacy &amp; marketing clients
            </motion.p>

            <motion.h1
              {...fadeUp(0.15)}
              className="mt-6 font-display text-[2.75rem] font-normal leading-[1.05] tracking-[-0.02em] text-pine-dark sm:text-6xl lg:text-[4.25rem]"
            >
              Your trusted <span className="accent-italic text-pine">pharmacist</span> &amp;{" "}
              <span className="accent-italic text-amber-dark">marketing</span> partner
            </motion.h1>

            <motion.p
              {...fadeUp(0.3)}
              className="mt-6 max-w-lg font-body text-lg leading-relaxed text-ink-soft"
            >
              Iqra, PharmD, offers patient-centred pharmacy care and helps
              healthcare and small-business brands communicate with the same
              clarity.
            </motion.p>

            <motion.div {...fadeUp(0.45)} className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-pine px-7 py-4 font-body text-sm font-semibold text-cream shadow-[0_12px_28px_-12px_rgba(31,75,67,0.8)] transition-all hover:-translate-y-0.5 hover:bg-pine-light"
              >
                Book a consultation
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full bg-white px-7 py-4 font-body text-sm font-semibold text-pine-dark ring-1 ring-pine/15 transition-all hover:-translate-y-0.5 hover:ring-pine/35"
              >
                Explore services
              </Link>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-white shadow-[0_40px_80px_-40px_rgba(22,36,31,0.45)] ring-8 ring-white">
              <Image
                src="/images/hero-pharmacist.jpg"
                alt="Healthcare professional in a white coat holding a stethoscope"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-[50%_70%]"
              />
            </div>

            <motion.div
              {...fadeUp(0.7)}
              className="absolute -left-4 top-10 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(22,36,31,0.4)] backdrop-blur sm:-left-10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-light text-pine-dark">
                <BadgeCheck size={20} />
              </span>
              <div>
                <p className="font-body text-sm font-bold text-pine-dark">Licensed PharmD</p>
                <p className="font-body text-xs text-ink-soft">Patient-centred care</p>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp(0.85)}
              className="absolute -right-3 bottom-10 flex items-center gap-3 rounded-2xl bg-pine px-4 py-3 text-cream shadow-[0_20px_40px_-20px_rgba(22,36,31,0.6)] sm:-right-8"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber font-display text-lg text-pine-dark">
                Rx
              </span>
              <div>
                <p className="font-body text-sm font-bold">Pharmacy + Marketing</p>
                <p className="font-body text-xs text-cream/70">Two practices, one standard</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Highlights row */}
        <motion.ul
          {...fadeUp(0.6)}
          className="mt-16 grid gap-4 rounded-3xl bg-white p-4 shadow-[0_20px_50px_-30px_rgba(22,36,31,0.35)] ring-1 ring-pine/5 sm:grid-cols-3 sm:gap-0 sm:p-2 lg:mt-20"
        >
          {highlights.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className={`flex items-center gap-4 px-4 py-3 sm:px-6 sm:py-5 ${
                i > 0 ? "sm:border-l sm:border-line/70" : ""
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage-light/70 text-pine-dark">
                <Icon size={20} />
              </span>
              <div>
                <p className="font-display text-lg leading-tight text-pine-dark">{title}</p>
                <p className="font-body text-sm text-ink-soft">{body}</p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
