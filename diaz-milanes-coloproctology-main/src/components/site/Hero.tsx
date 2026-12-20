import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

import portrait from "@/assets/retrato.webp";
import { doctor, keyFacts } from "@/content/site";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-primary-deep text-primary-foreground">
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[38rem] rounded-full border border-primary-foreground/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 size-[24rem] rounded-full border border-brass/25"
        aria-hidden="true"
      />

      <div className="container-site relative grid items-center gap-14 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-24">
        <div>
          <p className="eyebrow flex items-center gap-3 text-brass-soft">
            <span className="h-px w-8 bg-brass" aria-hidden="true" />
            Cirugía digestiva · {doctor.city}
          </p>
          <h1 className="mt-7 text-5xl leading-[1.04] sm:text-6xl xl:text-7xl">
            Precisión quirúrgica.
            <br />
            <em className="text-brass">Atención cercana.</em>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
            {doctor.name}. Cirujano general y del aparato digestivo, con especial dedicación a la coloproctología y a la
            cirugía laparoscópica.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href="#contacto"
              className="inline-flex items-center gap-4 bg-brass px-6 py-4 text-sm font-semibold text-primary-deep transition-transform hover:-translate-y-0.5"
            >
              Pedir cita <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#especialidades"
              className="inline-flex items-center gap-2 border-b border-primary-foreground/40 pb-1 text-sm font-semibold transition-colors hover:border-brass hover:text-brass-soft"
            >
              Áreas de atención <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -bottom-4 -right-4 h-full w-full border border-brass/60" aria-hidden="true" />
          <img
            src={portrait}
            alt="Dr. Juan Antonio Díaz Milanés a la entrada del área quirúrgica"
            width={896}
            height={1200}
            fetchPriority="high"
            className="relative aspect-[4/5] w-full object-cover object-[center_20%]"
          />
          <div className="absolute -left-4 bottom-8 max-w-[15rem] bg-background p-5 text-foreground shadow-elegant sm:-left-8">
            <p className="eyebrow text-brass">Consulta privada</p>
            <p className="mt-2 font-display text-xl leading-snug text-primary">Hospital HM Regla</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-3.5 shrink-0 text-brass" aria-hidden="true" />
              León · desde enero de 2027
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-primary-foreground/10">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {keyFacts.map((fact) => (
            <div
              key={fact.value}
              className="border-primary-foreground/10 py-7 pr-5 lg:border-l lg:pl-7 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="font-display text-2xl text-brass-soft">{fact.value}</dt>
              <dd className="mt-2 text-sm leading-snug text-primary-foreground/65">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
