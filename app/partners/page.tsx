import Link from "next/link";
import { ArrowIcon } from "@/components/arrow";
import { BrandMark } from "@/components/brand-mark";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "White-Label Dev Partner for Agencies | Selvi Infotech",
  description:
    "White-label development partner for software, web and design agencies. Architects and lead engineers deliver under your brand on scoped, paid projects.",
  path: "/partners/",
});

const glance: [string, string][] = [
  ["Who", "Architects and lead engineers, 13+ years each"],
  ["Model", "White-label, under your brand"],
  ["Paid by", "Fixed project price or day rate"],
  ["First step", "A short call, then your NDA"],
];

const reasons = [
  {
    title: "Senior from the first day",
    body: "Architects and lead engineers do the work. There is no junior layer between your brief and the code, and every one of them has 13+ years behind them.",
  },
  {
    title: "Any stack, chosen for the job",
    body: "We are a group of architects and lead engineers, so we pick up whatever the client’s project needs. If something is outside our depth, we tell you early.",
  },
  {
    title: "Invisible to your client",
    body: "White-label by default. We work under your brand and in your tools, and your client hears from you.",
  },
];

const scope = [
  ["Web applications and portals", "Customer portals, internal tools and dashboards with accounts, roles and reports."],
  ["Mobile apps", "Android and iOS products, from a first release to the next version."],
  ["APIs, back ends and integrations", "The systems behind a site or an app, and the links between them."],
  ["Cloud architecture and reviews", "Hosting, structure and a written note before a build starts."],
  ["Rescue and maintenance", "Taking over a project in trouble, or looking after one that is live."],
];

const steps = [
  ["Intro call", "We learn how you deliver, what size of project you usually win, and what overlap in working hours you need."],
  ["NDA and scope", "We sign yours first. Then we write down the scope of the first project together."],
  ["Build in cycles", "You see working software at the end of each cycle, and we report in the way your project manager prefers."],
  ["Handover", "Source, notes and documentation come to you, ready to pass on under your brand."],
];

const terms = [
  ["Pricing", "A fixed price per project, or a day rate. We agree which after the first call."],
  ["Confidentiality", "Your NDA, signed before we see any client material."],
  ["Working with your team", "Your channels and tools, with a named lead engineer as your point of contact."],
  ["Delivery", "Source and documentation are handed to you at the end of each project, as scoped."],
];

export default function PartnersPage() {
  return (
    <>
      <section className="border-b border-[#d9cdbb]">
        <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 pt-32 pb-16 md:pt-40 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-24">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "For Agencies" }]} />
            <p className="kicker mt-8">For agencies and studios</p>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.04] text-green-900">
              A senior bench for the projects you can’t staff this month.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Selvi Infotech works as a white-label development partner for software, web and design agencies. Architects and lead engineers deliver under your name, on paid, scoped projects.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={`mailto:${site.email}?subject=Partnership%20enquiry`} className="btn btn-gold">
                Book an intro call
                <ArrowIcon />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                Message on WhatsApp
              </a>
            </div>
          </div>
          <aside className="plate on-dark relative self-end overflow-hidden pb-20 lg:col-span-5" aria-label="At a glance">
            <BrandMark className="pointer-events-none absolute -right-10 -bottom-12 h-64 w-64 opacity-[0.16]" />
            <p className="kicker relative px-7 pt-8 sm:px-9">At a glance</p>
            <dl className="relative mt-5 pb-3">
              {glance.map(([term, detail]) => (
                <div key={term} className="row-rule row-rule-light grid gap-1 px-7 py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-5 sm:px-9">
                  <dt className="text-[0.72rem] font-semibold tracking-[0.16em] text-[#f0c868] uppercase sm:pt-1">{term}</dt>
                  <dd className="text-cream/90">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="kicker">Why agencies bring us in</p>
          <h2 className="mt-5 text-4xl leading-[1.08] md:text-5xl">Extra capacity, without lowering the bar.</h2>
        </div>
        <ul className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {reasons.map((item, index) => (
            <li key={item.title} className="border-t-2 border-green-900 pt-5">
              <span className="numeral text-3xl">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl text-green-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-[#d9cdbb] bg-cream-dark/55">
        <div className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-20 lg:px-8 lg:py-28">
          <div className="section-head">
            <div>
              <p className="kicker">What we take on</p>
              <h2 className="mt-5 text-4xl leading-[1.08] md:text-5xl">The work agencies hand us most.</h2>
            </div>
            <ul>
              {scope.map(([title, body]) => (
                <li key={title} className="row-rule grid gap-1 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-8">
                  <h3 className="text-2xl text-green-900">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="kicker">How an engagement runs</p>
          <h2 className="mt-5 text-4xl leading-[1.08] md:text-5xl">From first call to handover, in four steps.</h2>
        </div>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], index) => (
            <li key={title} className="border-t-2 border-green-900 pt-5">
              <span className="numeral text-3xl">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl text-green-900">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="plate on-dark" aria-labelledby="terms">
        <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-5">
            <p className="kicker">Terms in plain words</p>
            <h2 id="terms" className="mt-5 text-4xl leading-[1.08] text-cream md:text-5xl">
              Paid work, agreed on a call first.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/80">
              We don’t quote from a one-line brief. Tell us about the project, and we’ll agree the shape of the engagement together.
            </p>
          </div>
          <dl className="lg:col-span-7">
            {terms.map(([term, detail]) => (
              <div key={term} className="row-rule row-rule-light grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="text-[0.72rem] font-semibold tracking-[0.16em] text-[#f0c868] uppercase sm:pt-1.5">{term}</dt>
                <dd className="text-cream/90">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#f3ece3]">
        <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <h2 className="max-w-2xl text-4xl leading-[1.06] md:text-5xl">
              Start with a short call. No commitment.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Fifteen minutes is enough to see whether we fit the way you work.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={`mailto:${site.email}?subject=Partnership%20enquiry`} className="btn btn-gold">
                Email us
                <ArrowIcon />
              </a>
              <Link href="/about/" className="btn btn-line">
                Meet the team
              </Link>
            </div>
          </div>
          <dl className="text-[0.95rem] lg:col-span-5">
            <div className="row-rule grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-6">
              <dt className="text-[0.72rem] font-semibold tracking-[0.16em] text-gold uppercase sm:pt-0.5">Studio</dt>
              <dd className="text-green-900">
                {site.address.street}
                <br />
                {site.address.locality}
                <br />
                {site.address.region}
              </dd>
            </div>
            <div className="row-rule grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-6">
              <dt className="text-[0.72rem] font-semibold tracking-[0.16em] text-gold uppercase sm:pt-0.5">Email</dt>
              <dd><a className="text-green-900 underline decoration-[#d4ab4a] underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
            <div className="row-rule grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-6">
              <dt className="text-[0.72rem] font-semibold tracking-[0.16em] text-gold uppercase sm:pt-0.5">Phone</dt>
              <dd><a className="text-green-900 underline decoration-[#d4ab4a] underline-offset-4" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
