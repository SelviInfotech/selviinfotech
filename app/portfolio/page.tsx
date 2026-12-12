import { PageHero } from "@/components/page-hero";
import { publishedWork } from "@/data/home";
import { isPortfolioPublic, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

const caseStudies = isPortfolioPublic() ? projects : [];

export const metadata = pageMetadata({
  title: "Our Work | Software Projects | Selvi Infotech",
  description:
    "Published work by Selvi Infotech: software and websites built for IvyTax, ASHT, Achutha AI, and Ains, with links to the live sites.",
  path: "/portfolio/",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Projects we can name in public.
          </>
        }
        lede="These are published relationships. We link to the company site and do not invent results, stacks, or case-study numbers."
        crumbs={[{ name: "Home", path: "/" }, { name: "Our Work" }]}
      />
      <section className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-16 lg:px-8 lg:py-24">
        <ul>
          {publishedWork.map((project, index) => (
            <li key={project.name} className="row-rule">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="row-link group grid items-baseline gap-x-8 gap-y-2 py-9 md:grid-cols-[3rem_minmax(0,1.1fr)_minmax(0,1.4fr)_auto] md:px-3"
              >
                <span className="numeral text-xl">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-4xl text-green-900">{project.name}</span>
                  <span className="mt-2 block text-[0.72rem] font-semibold tracking-[0.16em] text-gold uppercase">{project.tags.join(" · ")}</span>
                </span>
                <span className="leading-relaxed text-muted-foreground">{project.summary}</span>
                <span className="row-arrow text-sm font-semibold text-green-900">Visit site ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          {caseStudies.map((project, index) => (
            <li key={project.title} className="row-rule grid items-baseline gap-x-8 gap-y-2 py-9 md:grid-cols-[3rem_minmax(0,1.1fr)_minmax(0,1.4fr)] md:px-3">
              <span className="numeral text-xl">{String(publishedWork.length + index + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-display text-4xl text-green-900">{project.title}</span>
                <span className="mt-2 block text-[0.72rem] font-semibold tracking-[0.16em] text-gold uppercase">{project.client}</span>
              </span>
              <span className="leading-relaxed text-muted-foreground">{project.summary}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
