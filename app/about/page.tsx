import Link from "next/link";
import { ClientStrip } from "@/components/client-strip";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { TeamSection } from "@/components/team-section";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Selvi Infotech | Software for Businesses Worldwide",
  description:
    "Selvi Infotech builds software, mobile apps, websites, and IT training for businesses worldwide. The company is led by founder Kumaran.",
  path: "/about/",
});

const facts = [
  ["Legal name", site.name],
  ["Udyam registration", site.udyam],
  ["Email", site.email],
  ["Phone and WhatsApp", site.phoneDisplay],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The company"
        title={
          <>
            About <span className="text-gold">Selvi Infotech</span>
          </>
        }
        lede="Selvi Infotech builds software, mobile apps, and websites, maintains systems that are already live, and trains people in the same tools."
        crumbs={[{ name: "Home", path: "/" }, { name: "About" }]}
      />

      <section className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 py-20 md:grid-cols-2 md:py-24 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">The studio</p>
          <h2 className="mt-3 font-display text-4xl text-green-900">In person when it helps, remote when it does not</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Training runs in person and as live online sessions. Cloud classes are primarily online because of the lab setup. A project starts with a written scope, whether everyone is in the same room or working remotely.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Selvi Infotech builds software, mobile applications, and IT training. The same people who write the software also teach the tools.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We work with startups and larger teams on systems that still need care after launch. Training is taught on real project work, and a completion certificate can be checked on the verification page.
          </p>
        </div>
        <div>
        <dl className="grid gap-3 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded border border-border bg-card p-5">
              <dt className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{label}</dt>
              <dd className="mt-2 break-words text-green-900 [overflow-wrap:anywhere]">
                {label === "Email" ? <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{value}</a> : null}
                {label === "Phone and WhatsApp" ? <a className="underline underline-offset-4" href={`tel:${site.phoneTel}`}>{value}</a> : null}
                {label !== "Email" && label !== "Phone and WhatsApp" ? value : null}
              </dd>
            </div>
          ))}
        </dl>
        </div>
      </section>

      <section className="border-y border-border bg-card py-10">
        <p className="px-5 text-center text-xs font-semibold tracking-[0.2em] text-gold uppercase">How we work</p>
        <ul className="mx-auto mt-6 flex max-w-[1760px] lg:w-[90%] flex-wrap justify-center gap-3 px-5">
          {["Written scope", "Hands-on training", "Agreed support", "Handover notes", "Visible cycles", "Scoped dates"].map((item) => (
            <li key={item} className="rounded-sm border border-[#d9cdbb] bg-cream px-4 py-2 text-sm font-medium text-green-900">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-border">
        <TeamSection detailed />
      </div>

      <section className="border-t border-border py-12 md:py-14" aria-labelledby="about-clients">
        <div className="mx-auto flex max-w-[1760px] lg:w-[90%] flex-col items-start gap-5 px-5 md:flex-row md:items-center md:justify-between md:gap-10 lg:px-8">
          <div className="max-w-md">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Trusted by</p>
            <h2 id="about-clients" className="mt-3 font-display text-4xl text-green-900">Companies we work with</h2>
            <p className="mt-3 text-muted-foreground">Names are shown as wordmarks. We do not use their logos here.</p>
          </div>
          <ClientStrip />
        </div>
        <p className="mt-8 text-center">
          <Link href="/contact/" className="text-sm font-semibold text-green-800 underline underline-offset-4">
            Work with us
          </Link>
        </p>
      </section>
      <CtaBand />
    </>
  );
}
