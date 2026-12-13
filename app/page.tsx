import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow";
import { Marquee } from "@/components/marquee";
import { Drift, ServiceStack, Spotlight } from "@/components/motion";
import { StatValue } from "@/components/stat-value";
import { TeamSection } from "@/components/team-section";
import { Words } from "@/components/words";
import { clients } from "@/data/clients";
import { homeServices, homeStats, processSteps, publishedWork, trainingPoints } from "@/data/home";
import { site } from "@/lib/site";

const startHere = [
  {
    label: "I have a project",
    line: "Build with us. A written scope first, then a quote.",
    cta: "Start a project",
    icon: "code",
    href: "/contact/",
  },
  {
    label: "I run an agency",
    line: "A white-label senior bench for your client work.",
    cta: "Partner with us",
    icon: "partner",
    href: "/partners/",
  },
  {
    label: "I want to learn",
    line: "Live training in Tamil or English, taught on real projects.",
    cta: "See the courses",
    icon: "learn",
    href: "/training/",
  },
];

const startIcons: Record<string, React.ReactNode> = {
  code: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />,
  partner: (
    <>
      <circle cx="9" cy="12" r="5" />
      <circle cx="15" cy="12" r="5" />
    </>
  ),
  learn: <path d="M2 9l10-5 10 5-10 5-10-5zM6 11.5V16c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-4.5M22 9v6" />,
};

const agencyTerms: [string, string][] = [
  ["Engagements", "Fixed price per project, or a day rate. Agreed after a first call."],
  ["Confidentiality", "Your NDA, signed before we see any client material."],
  ["Branding", "White-label. You stay the face of the project."],
  ["Technology", "Whatever the project needs. We choose with you."],
];

const heroChips = [
  {
    label: "Web",
    pos: "top-6 left-9 lg:-left-3",
    motion: "float-a",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
      </>
    ),
  },
  {
    label: "Cloud",
    pos: "top-[36%] right-2 lg:-right-4",
    motion: "float-b",
    icon: <path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18H7z" />,
  },
  {
    label: "AI",
    pos: "bottom-28 right-6 lg:right-2",
    motion: "float-a",
    icon: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />,
  },
];

const trustPoints = [
  { title: "A written scope before any code", text: "You get the scope, the plan and the quote on paper first. Nothing is built on a guess." },
  { title: "Senior engineers on the work", text: "Each core engineer has 13+ years in the industry. The people you speak to are the people who build." },
  { title: "Your NDA, signed first", text: "We sign your NDA before we see any client material. White-label work stays white-label." },
  { title: "Source code and notes handed over", text: "The code, the notes and the accounts stay in your name. Support after launch is agreed separately." },
];

const tickerItems = ["Custom software", "Mobile apps", "Cloud architecture", "AI solutions", "Websites", "Training", "Long-term support"];

/** Real screenshots go in public/images/work/<slug>.webp. Rows show one only when the file exists. */
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const screenshot = (name: string) => {
  const file = `/images/work/${slug(name)}.webp`;
  return existsSync(path.join(process.cwd(), "public", file)) ? file : null;
};

/** Hero photo: save it as public/images/hero.jpg (or .webp, .png). Without one, the hero shows the drawing sheet alone. */
const heroImage = ["hero.jpg", "hero.jpeg", "hero.webp", "hero.png"].map((name) => `/images/${name}`).find((file) => existsSync(path.join(process.cwd(), "public", file))) ?? null;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Spotlight className="overflow-hidden border-b border-[#d9cdbb] bg-cream text-green-900">
        {heroImage ? null : <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />}
        <div className={`relative z-10 mx-auto grid max-w-[1760px] lg:w-[90%] gap-14 px-5 pt-32 pb-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-40 lg:pb-24 ${heroImage ? "items-end lg:min-h-[46rem]" : "items-center"}`}>
          <div className="lg:col-span-6">
            <p className="kicker">Software studio for businesses worldwide</p>
            <h1 className="words-load mt-7 max-w-2xl text-[clamp(2.7rem,5.4vw,4.8rem)] leading-[1.03] text-green-900">
              <Words text="Senior engineers who build it, then stay to look after it." marks={["build it,", "look after it."]} />
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-green-900/80">
              Selvi Infotech is a studio of architects and lead engineers, each with 13+ years in the industry. We build web and mobile software, advise on cloud architecture, and teach the same tools in our training programs.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/contact/" prefetch={false} className="btn btn-gold">
                Discuss a project
                <ArrowIcon />
              </Link>
              <Link href="/portfolio/" prefetch={false} className="text-sm font-semibold text-green-900 underline decoration-[#d4ab4a] decoration-2 underline-offset-[6px] hover:text-[#8c6a1a]">
                See who we have worked with
              </Link>
            </div>
          </div>

          {heroImage ? null : (
            <div className="lg:col-span-6">
              <Drift>
                <div className="relative mx-auto max-w-[40rem] pb-10 pl-6 lg:mr-0 lg:ml-auto">
                  <div aria-hidden="true" className="absolute top-4 right-[-0.75rem] bottom-14 left-14 border border-[#f0c868]/50" />
                  <div className="reveal relative aspect-[4/3] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.65)]" style={{ "--reveal-delay": "1250ms" } as React.CSSProperties}>
                    <Image src="/images/hero-devices.webp" alt="A laptop showing code beside a phone running an app, on a desk with plants" fill priority sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
                  </div>
                  <div className="reveal absolute bottom-0 left-0 w-[52%] lg:-left-[6%] min-[1600px]:-left-[20%] min-[1700px]:-left-[42%] drop-shadow-[0_24px_28px_rgba(15,59,36,0.35)]" style={{ "--reveal-delay": "1450ms" } as React.CSSProperties}>
                    <div className="relative aspect-[735/449]">
                      <Image src="/images/project-mobile-cutout.webp" alt="Three phone screens showing a mobile app" fill sizes="(min-width: 1024px) 20rem, 52vw" className="object-contain" />
                    </div>
                  </div>
                  {heroChips.map((chip, index) => (
                    <div key={chip.label} aria-hidden="true" className={`reveal absolute ${chip.pos}`} style={{ "--reveal-delay": `${1650 + index * 150}ms` } as React.CSSProperties}>
                      <div className={`${chip.motion} flex items-center gap-2 rounded-full border border-[#d4ab4a]/50 bg-cream px-3.5 py-2 text-sm font-semibold text-green-900 shadow-[0_14px_30px_-12px_rgba(15,59,36,0.45)]`}>
                        <svg viewBox="0 0 24 24" className="size-4 text-[#b0801f]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          {chip.icon}
                        </svg>
                        {chip.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Drift>
            </div>
          )}
        </div>
        {heroImage ? (
          <div className="relative h-[26rem] w-full [mask-image:linear-gradient(to_bottom,transparent,black_28%)] sm:h-[32rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[64%] lg:[mask-image:linear-gradient(to_right,transparent,black_36%)]">
            <Image src={heroImage} alt="" fill priority sizes="(min-width: 1024px) 64vw, 100vw" className="object-cover object-[62%_18%]" />
          </div>
        ) : null}
      </Spotlight>

      {/* Trust strip */}
      <section aria-label="Companies we work with" className="border-b border-[#d9cdbb] bg-[#f3ece3]">
        <div className="mx-auto flex max-w-[1760px] flex-col gap-x-12 gap-y-3 px-5 py-5 lg:w-[90%] lg:flex-row lg:items-center lg:px-8">
          <p className="shrink-0 text-sm font-semibold text-green-900/70">Companies we work with</p>
          <ul className="flex flex-wrap items-center gap-x-9 gap-y-1">
            {clients.slice(0, 8).map((client) => (
              <li key={client.name} className="font-display text-xl text-green-900/85">
                {client.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Start here and figures */}
      <section className="border-b border-[#d9cdbb]">
        <ul className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-5 px-5 pt-14 md:grid-cols-3 lg:px-8">
          {startHere.map((item, index) => (
            <li key={item.label} className="reveal" style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}>
              <Link
                href={item.href}
                prefetch={false}
                className="group relative flex h-full flex-col justify-between gap-12 overflow-hidden rounded-[0.5rem] border border-[#d9cdbb] bg-[#f3ece3] p-7 transition-colors duration-300 hover:border-green-900 hover:bg-green-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-900 focus-visible:ring-offset-2 sm:p-8"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.18] bg-[#d4ab4a] transition-transform duration-500 group-hover:scale-x-100 group-hover:bg-[#f0c868]" />
                <span>
                  <span className="flex size-12 items-center justify-center rounded-full bg-[#d4ab4a]/20 text-gold transition-colors duration-300 group-hover:bg-[#f0c868]/20 group-hover:text-[#f0c868]">
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {startIcons[item.icon]}
                    </svg>
                  </span>
                  <span className="mt-6 block font-display text-3xl leading-tight text-green-900 transition-colors duration-300 group-hover:text-cream">{item.label}</span>
                  <span className="mt-3 block max-w-[20rem] leading-snug text-muted-foreground transition-colors duration-300 group-hover:text-cream/80">{item.line}</span>
                </span>
                <span className="flex items-center justify-between border-t border-[#d9cdbb] pt-5 text-sm font-semibold text-green-900 transition-colors duration-300 group-hover:border-cream/25 group-hover:text-cream">
                  {item.cta}
                  <span className="flex size-9 items-center justify-center rounded-full bg-green-900 text-cream transition duration-300 group-hover:translate-x-1 group-hover:bg-[#f0c868] group-hover:text-green-900">
                    <ArrowIcon className="size-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <dl className="mx-auto grid max-w-[1760px] lg:w-[90%] grid-cols-2 gap-x-10 gap-y-10 px-5 py-14 lg:grid-cols-5 lg:px-8 lg:py-16">
          {homeStats.map((item, index) => (
            <div key={item.label} className="reveal relative border-t-2 border-[#d4ab4a] pt-6" style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}>
              <dd className="numeral relative text-5xl leading-none md:text-5xl xl:text-6xl 2xl:text-7xl">
                <span aria-hidden="true" className="absolute -top-2 -left-3 size-12 rounded-full border border-[#d4ab4a]/60 md:size-14 xl:size-16" />
                <span className="relative">{"text" in item ? item.text : <StatValue value={item.count} suffix={item.suffix} />}</span>
              </dd>
              <dt className="mt-4 max-w-[12rem] text-sm leading-snug text-muted-foreground">{item.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <Marquee items={tickerItems} />

      {/* Services */}
      <section id="services" className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="kicker">What we do</p>
            <h2 className="reveal-words mt-5 text-4xl leading-[1.05] md:text-6xl">
              <Words text="Five kinds of work," />{" "}
              <Words text="one team." offset={4} />
            </h2>
          </div>
          <p className="reveal max-w-md leading-relaxed text-muted-foreground lg:col-span-5 lg:justify-self-end">
            From a first architecture note to a live system that someone still looks after. Each piece can be bought on its own.
          </p>
        </div>
        <div className="mt-12 md:mt-16">
          <ServiceStack services={homeServices} />
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-y border-[#d9cdbb] bg-cream-dark/55">
        <div className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="kicker">How a project runs</p>
            <h2 className="reveal-words mt-5 text-4xl leading-[1.08] md:text-5xl">
              <Words text="Five steps. You can see the work at each one." />
            </h2>
          </div>
          <div className="reveal-line mt-14 h-[2px] bg-[#d4ab4a]" aria-hidden="true" />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <li key={step.num} className="reveal pt-6" style={{ "--reveal-delay": `${index * 110}ms` } as React.CSSProperties}>
                <span className="numeral text-3xl">{step.num}</span>
                <h3 className="mt-3 text-2xl text-green-900">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Agencies */}
      <Spotlight className="plate on-dark" labelledBy="agencies">
        <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-6">
            <p className="kicker">For agencies and studios</p>
            <h2 id="agencies" className="reveal-words mt-5 text-4xl leading-[1.08] text-cream md:text-5xl">
              <Words text="A senior engineering bench for" />{" "}
              <Words text="your" offset={5} />{" "}
              <Words text="client work." offset={6} />
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/80">
              When your own team is full, we step in as your development partner. Architects and lead engineers deliver under your brand, on paid, scoped projects.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/partners/" className="btn btn-gold">
                How partnerships work
                <ArrowIcon />
              </Link>
              <a href={`mailto:${site.email}?subject=Partnership%20enquiry`} className="btn btn-line">
                Write to us
              </a>
            </div>
          </div>
          <dl className="lg:col-span-6">
            {agencyTerms.map(([term, detail], index) => (
              <div key={term} className="row-rule row-rule-light reveal grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6" style={{ "--reveal-delay": `${index * 100}ms` } as React.CSSProperties}>
                <dt className="text-[0.72rem] font-semibold tracking-[0.16em] text-[#f0c868] uppercase sm:pt-1.5">{term}</dt>
                <dd className="text-cream/90">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Spotlight>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-20 lg:px-8 lg:py-28">
        <div className="section-head">
          <div>
            <p className="kicker">Our work</p>
            <h2 className="reveal-words mt-5 text-4xl leading-[1.08] md:text-5xl">
              <Words text="Clients we can name in public." />
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
              We list only published relationships and we do not invent results or client stories.
            </p>
            <Link href="/portfolio/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-900 underline decoration-[#d4ab4a] decoration-2 underline-offset-[6px]">
              All projects
              <ArrowIcon />
            </Link>
          </div>
          <ul>
            {publishedWork.map((project, index) => (
              <li key={project.name} className="row-rule reveal" style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}>
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="row-link group grid items-center gap-x-7 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto] ">
                  {screenshot(project.name) ? (
                    <span className="hidden aspect-[16/10] overflow-hidden border border-[#d9cdbb] transition-transform duration-500 group-hover:-translate-y-1 sm:block">
                      <Image src={screenshot(project.name) as string} alt={`${project.name} website`} width={640} height={400} className="size-full object-cover object-top" />
                    </span>
                  ) : null}
                  <span>
                    <span className="block font-display text-3xl text-green-900">{project.name}</span>
                    <span className="mt-1 block text-[0.72rem] font-semibold tracking-[0.14em] text-gold uppercase">{project.tags.join(" · ")}</span>
                    <span className="mt-2 block max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">{project.summary}</span>
                  </span>
                  <span className="row-arrow hidden text-sm font-semibold text-green-900 sm:inline">Visit site ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-[#d9cdbb]">
        <TeamSection />
      </div>

      {/* Training */}
      <section className="border-y border-[#d9cdbb] bg-cream-dark/55" aria-labelledby="training-band">
        <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <p className="kicker">Training</p>
            <h2 id="training-band" className="reveal-words mt-5 text-4xl leading-[1.08] md:text-5xl">
              <Words text="The people who write the software also" />{" "}
              <Words text="teach" offset={7} />{" "}
              <Words text="it." offset={8} />
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Live online training for people who want to learn on real projects. Corporate programs are scoped for the team in front of us.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/training/" className="btn btn-ink">
                Explore training
                <ArrowIcon />
              </Link>
              <Link href="/verify/" className="btn btn-line">
                Verify a certificate
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
          <div className="relative mb-8 aspect-[16/9] overflow-hidden">
            <Image src="/images/training-session.webp" alt="An instructor teaching an online class from a laptop" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <ul className="grid content-start">
              {trainingPoints.map((point) => (
              <li key={point.label} className="row-rule py-3.5 pr-4 text-lg text-green-900">
                <span className="mr-3 inline-block h-px w-5 translate-y-[-0.3em] bg-[#d4ab4a] align-middle" aria-hidden="true" />
                {point.label}
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      {/* Any stack */}
      <section className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-16 lg:px-8" aria-labelledby="any-stack">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 id="any-stack" className="text-4xl leading-tight md:text-5xl lg:col-span-7">We are open to any stack, and we adopt yours.</h2>
          <p className="leading-relaxed text-muted-foreground lg:col-span-5">
            Your team may already work in a particular technology, or have nothing fixed yet. Either way we fit the project, and where the choice is open we say what we would use and why.
          </p>
        </div>
      </section>

      {/* Why teams trust us */}
      <section aria-labelledby="trust" className="border-t border-[#d9cdbb]">
        <div className="mx-auto grid max-w-[1760px] gap-10 px-5 py-20 lg:w-[90%] lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="kicker">Why teams trust us</p>
            <h2 id="trust" className="mt-5 text-4xl leading-[1.08] md:text-5xl">What you can check before you hire us.</h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Four things we do on every project. Each one is something you can ask to see before any money changes hands.
            </p>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {trustPoints.map((point) => (
              <li key={point.title} className="row-rule flex gap-5 py-6">
                <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full bg-green-900 text-[#f0c868]">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span>
                  <span className="block font-display text-2xl leading-tight text-green-900">{point.title}</span>
                  <span className="mt-2 block max-w-xl leading-relaxed text-muted-foreground">{point.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Companies */}
      <section className="border-t border-[#d9cdbb] bg-cream-dark/55" aria-labelledby="companies">
        <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-10 px-5 py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <h2 id="companies" className="text-3xl leading-tight md:text-4xl lg:col-span-4">Companies we work with</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {clients.map((client) => (
              <li key={client.name} className="border-t border-[#d9cdbb] py-5 font-display text-2xl text-green-900">
                {client.href ? (
                  <a href={client.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[#d4ab4a] decoration-2 underline-offset-[0.3em] hover:text-green-800">
                    {client.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  client.name
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-[#d9cdbb] bg-[#f3ece3]">
        <div className="mx-auto grid max-w-[1760px] lg:w-[90%] gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <h2 className="reveal-words max-w-2xl text-5xl leading-[1.03] md:text-7xl">
              <Words text="Tell us what the system" />{" "}
              <Words text="has to do." offset={5} />
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">We reply with questions, then a written scope. Clients are welcome from anywhere.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact/" className="btn btn-gold">
                Discuss a project
                <ArrowIcon />
              </Link>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                WhatsApp us
              </a>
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
