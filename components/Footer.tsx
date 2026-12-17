import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-pine-dark text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-cream/75">
            Licensed pharmacist and marketing consultant, helping patients
            feel cared for and helping healthcare brands sound like it too.
          </p>
        </div>

        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-amber-light">
            Site
          </p>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-cream/80">
            <li>
              <Link className="link-grow transition-colors hover:text-cream" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="link-grow transition-colors hover:text-cream" href="/about">
                About Iqra
              </Link>
            </li>
            <li>
              <Link className="link-grow transition-colors hover:text-cream" href="/services">
                Pharmacy Services
              </Link>
            </li>
            <li>
              <Link className="link-grow transition-colors hover:text-cream" href="/marketing-services">
                Marketing Services
              </Link>
            </li>
            <li>
              <Link className="link-grow transition-colors hover:text-cream" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-amber-light">
            Get in touch
          </p>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-cream/80">
            <li>
              <Placeholder>Pharmacy address — add street, city, state, ZIP</Placeholder>
            </li>
            <li>
              <Placeholder>Phone — add pharmacy phone number</Placeholder>
            </li>
            <li>
              <Placeholder>Email — add business email</Placeholder>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-3 px-5 py-6 text-xs text-cream/60 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Iqra. All rights reserved.</p>
          <p>
            <Placeholder>License # — add state board license number</Placeholder>
          </p>
        </div>
      </div>
    </footer>
  );
}
