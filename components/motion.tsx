"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowIcon } from "@/components/arrow";
import Image from "next/image";
import type { HomeService } from "@/data/home";

/** Dark panel with a soft gold light that follows the pointer. */
export function Spotlight({ children, className = "", as: Tag = "section", labelledBy }: { children: ReactNode; className?: string; as?: "section" | "aside" | "div"; labelledBy?: string }) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    const node = ref.current;
    if (!node || event.pointerType === "touch") return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };
  const Component = Tag as "section";
  return (
    <Component ref={ref as React.RefObject<HTMLElement>} onPointerMove={onMove} aria-labelledby={labelledBy} className={`spot ${className}`}>
      {children}
    </Component>
  );
}

/** Slow vertical drift tied to page scroll. */
export function Drift({ children, className = "", distance = 36 }: { children: ReactNode; className?: string; distance?: number }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -distance]);
  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

const serviceDetail: Record<HomeService["icon"], { points: string[]; image: string; alt: string }> = {
  software: {
    points: ["A written scope before any code is written", "Web, desktop and business applications", "Source code and notes handed over", "Support after launch, scoped separately"],
    image: "/images/project-enterprise.webp",
    alt: "A business dashboard open on a laptop and a monitor",
  },
  cloud: {
    points: ["A written note on architecture and hosting", "A read of what you run today and where it is fragile", "A phased plan: the next month, then the rest"],
    image: "/images/project-cloud.webp",
    alt: "Cloud servers connected to a database and a security shield",
  },
  mobile: {
    points: ["Android and iOS", "One shared codebase or native, chosen for the app", "Scope agreed before the first screen"],
    image: "/images/project-mobile.webp",
    alt: "Three phone screens showing a mobile app",
  },
  training: {
    points: ["Live interactive sessions", "Taught on real projects", "Doubt support and a certificate", "Tamil or English"],
    image: "/images/training-session.webp",
    alt: "An instructor teaching an online class from a laptop",
  },
  consulting: {
    points: ["Advice before a build", "Scoped fixes after launch", "A fixed list of tasks or a monthly block of hours"],
    image: "/images/work/consulting.webp",
    alt: "People in a meeting reviewing notes around a table",
  },
};

function StackCard({ service, index, total }: { service: HomeService; index: number; total: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const active = wide && !reduce && index < total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, active ? 0.93 : 1]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, active ? 0.5 : 0]);
  const detail = serviceDetail[service.icon];
  const dark = index % 2 === 0;

  return (
    <li ref={ref} className="md:sticky" style={{ top: wide ? `${96 + index * 18}px` : undefined }}>
      <motion.article
        style={{ scale, transformOrigin: "50% 0%" }}
        className={`reveal relative overflow-hidden rounded-[0.5rem] border ${dark ? "plate on-dark border-[#0f3b24]" : "border-[#d9cdbb] bg-[#f3ece3]"}`}
      >
        <div className="grid lg:grid-cols-12">
          <div className="relative aspect-[16/9] lg:order-last lg:col-span-5 lg:aspect-auto lg:min-h-[22rem]">
            <Image src={detail.image} alt={detail.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-4">
            <div>
              <h3 className={`text-3xl leading-tight md:text-[2.2rem] ${dark ? "text-cream" : "text-green-900"}`}>{service.title}</h3>
              <p className={`mt-4 max-w-md leading-relaxed ${dark ? "text-cream/75" : "text-muted-foreground"}`}>{service.body}</p>
            </div>
            <Link
              href={service.href}
              className={`group inline-flex w-fit items-center gap-2 border-b-2 pb-1 text-sm font-semibold ${dark ? "border-[#f0c868] text-cream" : "border-[#d4ab4a] text-green-900"}`}
            >
              Learn more
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="sr-only"> about {service.title}</span>
            </Link>
          </div>
          <div className={`p-7 sm:p-10 lg:col-span-3 lg:border-l ${dark ? "border-cream/15" : "border-[#d9cdbb]"}`}>
            <p className={`text-sm font-semibold ${dark ? "text-[#f0c868]" : "text-gold"}`}>What you get</p>
            <ul className="mt-3">
              {detail.points.map((point) => (
                <li key={point} className={`border-b py-3 text-[0.98rem] leading-snug last:border-b-0 ${dark ? "border-cream/15 text-cream/90" : "border-[#d9cdbb] text-green-900"}`}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <motion.span aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#0a2a19]" />
      </motion.article>
    </li>
  );
}

/** Cards that pile up as you scroll, each one settling behind the next. */
export function ServiceStack({ services }: { services: HomeService[] }) {
  return (
    <ol className="grid gap-6 md:gap-10">
      {services.map((service, index) => (
        <StackCard key={service.title} service={service} index={index} total={services.length} />
      ))}
    </ol>
  );
}
