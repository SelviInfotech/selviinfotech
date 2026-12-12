/** Large, slow ticker. The copy repeats for the loop and is hidden from assistive tech the second time. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
          <span className="font-display text-4xl text-green-900 md:text-6xl">{item}</span>
          <span className="size-2 shrink-0 rotate-45 bg-[#d4ab4a]" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee border-y border-[#d9cdbb] bg-cream py-6 md:py-8">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
