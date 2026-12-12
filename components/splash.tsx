import { lotusPath, lotusPetals } from "@/lib/lotus";

/**
 * Opening screen: the lotus draws itself, then the whole panel fades away.
 * Pure CSS (see .splash in globals.css), so it never blocks the page without script
 * and is skipped for people who prefer reduced motion.
 */
export function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <div className="flex flex-col items-center gap-7">
        <svg viewBox="0 0 64 64" className="size-24 sm:size-28" focusable="false">
          {lotusPetals.map((petal, index) => (
            <path
              key={`${petal.rotation}-${petal.length}`}
              className="splash-petal"
              style={{ ["--i" as string]: index }}
              d={lotusPath(petal, 32, 40, 16)}
              pathLength={1}
              fill="none"
              stroke="#f0c868"
              strokeWidth="1.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
        </svg>
        <p className="splash-word font-sans text-[0.8rem] font-semibold tracking-[0.34em] text-cream sm:text-sm">SELVI INFOTECH</p>
      </div>
    </div>
  );
}
