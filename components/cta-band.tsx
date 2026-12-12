import Link from "next/link";
import { ArrowIcon } from "@/components/arrow";

export function CtaBand({
  title = "Tell us what the system has to do.",
  body = "We reply with questions, then a written scope.",
}: {
  title?: string;
  body?: string;
  layout?: "band" | "panel";
}) {
  return (
    <section className="plate on-dark">
      <div className="mx-auto flex max-w-[1760px] lg:w-[90%] flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-end md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl leading-[1.08] text-cream md:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-cream/75">{body}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact/" className="btn btn-gold">
            Discuss a project
            <ArrowIcon />
          </Link>
          <Link href="/verify/" className="btn btn-line">
            Verify a certificate
          </Link>
        </div>
      </div>
    </section>
  );
}
