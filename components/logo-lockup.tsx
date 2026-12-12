import { BrandMark } from "@/components/brand-mark";

export function LogoLockup({
  tone = "dark",
  size = "md",
  className = "",
}: {
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
}) {
  const title = tone === "light" ? "text-cream" : "text-green-900";
  const mark = size === "lg" ? "h-14 w-14 sm:h-16 sm:w-16" : "h-11 w-11";
  const word = size === "lg" ? "text-[0.95rem] tracking-[0.16em] sm:text-[1.1rem] sm:tracking-[0.18em]" : "text-[0.98rem] tracking-[0.16em]";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark className={`${mark} shrink-0`} />
      <span className="leading-none">
        <span className={`block font-sans font-semibold ${word} ${title}`}>SELVI INFOTECH</span>
      </span>
    </span>
  );
}
