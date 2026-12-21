import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";

import { contact, doctor } from "@/content/site";

import { SectionHeading } from "./SectionHeading";
import { Monogram } from "./SiteHeader";

export function Contact() {
  const { regla, sanFrancisco } = contact;
  return (
    <section id="contacto" className="bg-primary-deep py-20 text-primary-foreground lg:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHeading
            onDark
            eyebrow="Consulta privada · León"
            title={
              <>
                Solicite su <em>cita.</em>
              </>
            }
            intro="Consulta de Cirugía General y del Aparato Digestivo en HM Regla a partir de enero de 2027. Las citas se gestionan directamente con el servicio de citación del hospital."
          />
          <a
            href={`tel:${regla.appointments.tel}`}
            className="mt-10 block border border-brass/50 p-7 transition-colors hover:bg-primary"
          >
            <p className="eyebrow text-brass-soft">Cita previa · {regla.name}</p>
            <p className="mt-3 flex items-center gap-4 font-display text-4xl sm:text-5xl">
              <Phone className="size-7 shrink-0 text-brass" aria-hidden="true" />
              {regla.appointments.label}
            </p>
          </a>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold">
                <MapPin className="size-4 text-brass" aria-hidden="true" />
                {regla.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">
                {regla.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                Centralita:{" "}
                <a href={`tel:${regla.switchboard.tel}`} className="underline underline-offset-4 hover:text-brass-soft">
                  {regla.switchboard.label}
                </a>
              </p>
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold">
                <MapPin className="size-4 text-brass" aria-hidden="true" />
                {sanFrancisco.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">
                <span className="block">{sanFrancisco.address}</span>
                Citas:{" "}
                <a
                  href={`tel:${sanFrancisco.appointments.tel}`}
                  className="underline underline-offset-4 hover:text-brass-soft"
                >
                  {sanFrancisco.appointments.label}
                </a>
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            <a
              href={doctor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border-b border-brass/60 pb-1 text-sm font-semibold transition-colors hover:text-brass-soft"
            >
              Perfil profesional en LinkedIn <ArrowUpRight className="size-4 text-brass" aria-hidden="true" />
            </a>
            <a
              href={doctor.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border-b border-brass/60 pb-1 text-sm font-semibold transition-colors hover:text-brass-soft"
            >
              Instagram · {doctor.instagramHandle} <ArrowUpRight className="size-4 text-brass" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="bg-background p-8 text-foreground sm:p-10">
          <h3 className="font-display text-3xl text-primary">Cómo pedir cita</h3>
          <ol className="mt-7">
            {[
              <>
                Llame al <strong className="text-primary">{regla.appointments.label}</strong>, teléfono de cita previa
                de HM Regla.
              </>,
              <>
                Indique que desea una consulta con el <strong className="text-primary">{doctor.name}</strong>, en
                Cirugía General y del Aparato Digestivo.
              </>,
              <>
                Confirme con el hospital la disponibilidad, el horario y las condiciones de su aseguradora o modalidad
                de consulta.
              </>,
            ].map((step, index) => (
              <li key={index} className="flex gap-5 border-t border-border py-5 text-sm leading-relaxed text-foreground/85">
                <span className="font-display text-2xl text-brass">0{index + 1}</span>
                <p className="pt-1">{step}</p>
              </li>
            ))}
          </ol>
          <a
            href={regla.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-3 bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
          >
            Información de HM Regla <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <p className="mt-7 text-xs leading-relaxed text-muted-foreground">
            Este sitio web ofrece información profesional y no sustituye la valoración médica. No está destinado a
            urgencias: ante una urgencia, acuda a un servicio de urgencias o llame al 112.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-primary-deep py-10 text-primary-foreground">
      <div className="container-site flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Link to="/" hash="inicio" className="flex items-center gap-3">
          <Monogram onDark />
          <span className="leading-tight">
            <strong className="block text-sm font-semibold">{doctor.name}</strong>
            <span className="block text-xs text-primary-foreground/60">{doctor.specialty}</span>
          </span>
        </Link>
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-primary-foreground/70">
          <a href={doctor.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brass-soft">
            Instagram
          </a>
          <a href={doctor.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-brass-soft">
            LinkedIn
          </a>
          <Link to="/" hash="contacto" className="hover:text-brass-soft">
            Contacto
          </Link>
        </div>
      </div>
      <div className="container-site mt-8 flex flex-wrap justify-between gap-3 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/50">
        <span>© 2026 {doctor.name}</span>
        <span className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/aviso-legal" className="hover:text-brass-soft">
            Aviso legal
          </Link>
          <Link to="/politica-de-privacidad" className="hover:text-brass-soft">
            Política de privacidad
          </Link>
          <Link to="/politica-de-cookies" className="hover:text-brass-soft">
            Política de cookies
          </Link>
        </span>
      </div>
    </footer>
  );
}
