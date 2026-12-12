import Image from "next/image";
import { BrandMark } from "@/components/brand-mark";
import { team, teamExperience } from "@/data/team";

export function Portrait({ name, photo, alt }: { name: string; photo: string | null; alt?: string }) {
  if (photo) {
    return (
      <Image
        src={photo}
        alt={alt ?? name}
        width={800}
        height={1068}
        sizes="(min-width: 1024px) 26vw, (min-width: 640px) 40vw, 90vw"
        className="aspect-[4/5] w-full object-cover object-top"
      />
    );
  }
  return (
    <div className="plate relative grid aspect-[16/11] w-full place-items-center" aria-hidden="true">
      <span className="pointer-events-none absolute inset-3 border border-[#d4ab4a]/45" />
      <span className="font-display text-[6.5rem] leading-none text-cream/90 italic">{name.slice(0, 1)}</span>
    </div>
  );
}

export function TeamSection({ id = "team", detailed = false }: { id?: string; detailed?: boolean }) {
  return (
    <section id={id} className="mx-auto max-w-[1760px] lg:w-[90%] px-5 py-20 lg:px-8 lg:py-28">
      <div className="section-head">
        <div>
          <p className="kicker">The team</p>
          <h2 className="mt-5 text-4xl leading-[1.08] md:text-5xl">
            Senior people on every project.
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
            Selvi Infotech is a group of architects and lead engineers. Every member of the core team has {teamExperience} years in the industry, and the people who plan your system are the people who build it.
          </p>
        </div>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {team.map((member) => (
            <li key={member.name}>
              <div className="overflow-hidden border border-[#d9cdbb] bg-card">
                <Portrait name={member.name} photo={member.photo} alt={member.photoAlt} />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#d9cdbb] pb-3">
                <h3 className="text-2xl text-green-900">{member.name}</h3>
                <p className="text-right text-[0.72rem] font-semibold tracking-[0.14em] text-gold uppercase">{member.role}</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detailed ? (member.bio ?? member.note) : member.note}</p>
            </li>
          ))}
          <li className="plate on-dark relative flex min-h-64 flex-col justify-end overflow-hidden p-7 sm:p-8">
            <BrandMark className="pointer-events-none absolute -top-8 -right-8 h-56 w-56 opacity-[0.18]" />
            <p className="numeral relative text-5xl !text-[#f0c868]">{teamExperience}</p>
            <p className="relative mt-3 font-display text-2xl leading-snug text-cream">Years of industry experience in every core engineer.</p>
            <p className="relative mt-3 text-sm leading-relaxed text-cream/70">Architects and lead engineers who plan the system and then build it.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
