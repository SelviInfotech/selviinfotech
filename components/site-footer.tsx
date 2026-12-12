import Image from "next/image";
import Link from "next/link";
import { LogoLockup } from "@/components/logo-lockup";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

const year = new Date().getFullYear();

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/portfolio/", label: "Our Work" },
  { href: "/partners/", label: "For Agencies" },
  { href: "/training/", label: "Training" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
  { href: "/verify/", label: "Verify a certificate" },
];

const serviceLinks = [
  { href: "/services/software-development/", label: "Software Development" },
  { href: "/services/web-development/", label: "Web Development" },
  { href: "/services/mobile-app-development/", label: "Mobile App Development" },
  { href: "/services/it-consulting/", label: "Cloud & Architecture" },
  { href: "/training/", label: "IT Training" },
  { href: "/services/web-maintenance/", label: "Consulting & Support" },
];

const heading = "font-sans text-[0.72rem] font-semibold tracking-[0.18em] text-[#f0c868] uppercase";

export function SiteFooter() {
  return (
    <footer className="plate on-dark">
      <div className="border-b border-white/15">
        <div className="mx-auto max-w-[1760px] lg:w-[90%] px-5 pt-14 pb-12 lg:px-8">
          <div className="relative mx-auto aspect-[1200/522] w-full max-w-4xl" aria-hidden="true">
            <Image src="/decor/world-dots.svg" alt="" fill unoptimized sizes="(min-width: 896px) 896px, 100vw" className="object-contain opacity-55" />
            <span className="absolute top-[44.3%] left-[71.9%] block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f0c868]" />
            <span className="absolute top-[44.3%] left-[71.9%] block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f0c868] motion-safe:animate-ping" />
          </div>
          <p className="mt-6 text-center font-display text-2xl text-cream md:text-3xl">Working with clients worldwide.</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 py-20 md:grid-cols-12 lg:px-8 lg:py-28">
        <div className="md:col-span-4">
          <LogoLockup tone="light" size="lg" />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-cream/75">
            Software, cloud architecture and practical training, from a studio of architects and lead engineers.
          </p>
          <SocialLinks
            variant="icons"
            className="mt-6 flex gap-2"
            linkClassName="inline-flex size-10 items-center justify-center rounded border border-[#e7c97a]/40 text-[#f0c868] hover:bg-white/10"
          />
        </div>
        <div className="md:col-span-2">
          <h2 className={heading}>Pages</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-cream/85">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white hover:underline hover:decoration-[#d4ab4a] hover:underline-offset-4" href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className={heading}>Services</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-cream/85">
            {serviceLinks.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white hover:underline hover:decoration-[#d4ab4a] hover:underline-offset-4" href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className={heading}>Contact</h2>
          <ul className="mt-5 space-y-2 text-sm text-cream/85">
            <li>
              <a className="break-words hover:text-white [overflow-wrap:anywhere]" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a className="hover:text-white" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1760px] lg:w-[90%] flex-col gap-1 px-5 py-5 text-[0.8rem] text-cream/60 sm:flex-row sm:justify-between lg:px-8">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Udyam {site.udyam}</p>
        </div>
      </div>
    </footer>
  );
}
