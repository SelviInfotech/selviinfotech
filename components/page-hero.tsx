import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  crumbs: { name: string; path?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-[#d9cdbb] bg-cream">
      <div className="mx-auto max-w-[1760px] lg:w-[90%] px-5 pt-32 pb-14 md:pt-40 md:pb-20 lg:px-8">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="kicker mt-8">{eyebrow}</p> : null}
        <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.04] text-green-900">{title}</h1>
        {lede ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lede}</p> : null}
        {children}
      </div>
    </section>
  );
}
