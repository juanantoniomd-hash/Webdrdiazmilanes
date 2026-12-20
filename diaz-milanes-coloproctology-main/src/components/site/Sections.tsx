import { ArrowUpRight, Info, ScanLine, Stethoscope, Microscope, Activity } from "lucide-react";

import team from "@/assets/equipo-quirurgico.webp";
import training from "@/assets/formacion.webp";
import liver from "@/assets/planificacion-hepatica.webp";
import {
  academicCareer,
  clinicalCareer,
  conditions,
  doctor,
  education,
  endoanalSource,
  endoanalUses,
  principles,
  publicationsSummary,
  specialties,
} from "@/content/site";

import { SectionHeading } from "./SectionHeading";

const specialtyIcons = [Stethoscope, Activity, Microscope, ScanLine];

export function Intro() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-24">
        <SectionHeading
          eyebrow="Área de dedicación"
          title={
            <>
              Una visión especializada de la <em>cirugía digestiva.</em>
            </>
          }
        />
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground lg:pt-10">
          <p>
            La valoración de cada paciente comienza por escuchar, comprender el problema y explicar las alternativas
            disponibles. La indicación de un tratamiento debe adaptarse a la situación clínica y a las necesidades de
            cada persona.
          </p>
          <p>
            Mi actividad se centra en la Cirugía General y del Aparato Digestivo, con especial interés en la patología
            colorrectal y proctológica y en el abordaje laparoscópico cuando está indicado.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Specialties() {
  return (
    <section id="especialidades" className="py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Áreas de atención"
          title={
            <>
              Especialidades y <em>técnicas</em>
            </>
          }
          intro="Información orientativa sobre las principales áreas de dedicación. La indicación diagnóstica o terapéutica requiere una valoración médica individual."
        />
        <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((item, index) => {
            const Icon = specialtyIcons[index] ?? Stethoscope;
            return (
              <article key={item.title} className="group flex flex-col bg-card p-7 transition-colors hover:bg-primary">
                <div className="flex items-start justify-between">
                  <Icon className="size-9 text-brass" strokeWidth={1.25} aria-hidden="true" />
                  <span className="text-xs tracking-widest text-muted-foreground group-hover:text-primary-foreground/50">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl text-primary group-hover:text-primary-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground group-hover:text-primary-foreground/70">
                  {item.text}
                </p>
                <ul className="mt-7 border-t border-border group-hover:border-primary-foreground/15">
                  {item.items.map((entry) => (
                    <li
                      key={entry}
                      className="flex gap-2.5 border-b border-border py-2.5 text-sm text-foreground/80 group-hover:border-primary-foreground/15 group-hover:text-primary-foreground/85"
                    >
                      <span className="text-brass" aria-hidden="true">
                        —
                      </span>
                      {entry}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          La inclusión de una patología en esta página no implica que todos los pacientes requieran cirugía. El
          tratamiento se decide tras una evaluación clínica.
        </p>
      </div>
    </section>
  );
}

export function Conditions() {
  return (
    <section id="patologias" className="bg-surface py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Información para pacientes"
          title={
            <>
              Problemas que <em>trato</em>
            </>
          }
          intro="Una guía inicial sobre algunas de las patologías más habituales. Cada caso requiere una valoración clínica individual para confirmar el diagnóstico y decidir el tratamiento más adecuado."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {conditions.map((item, index) => (
            <article
              key={item.title}
              className="flex flex-col border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <p className="eyebrow text-brass">
                0{index + 1} / {item.area}
              </p>
              <h3 className="mt-5 font-display text-2xl leading-tight text-primary">{item.title}</h3>
              <p className="mt-3 mb-7 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              <a
                href="#contacto"
                className="mt-auto flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-primary transition-colors hover:text-brass"
              >
                Solicitar valoración <ArrowUpRight className="size-4 text-brass" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <div className="mt-8 flex items-start gap-4 border-l-2 border-brass bg-card p-6">
          <Info className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong className="text-primary">Importante:</strong> esta información es general y no sustituye una
            consulta médica. El sangrado rectal no debe atribuirse automáticamente a hemorroides. Ante dolor intenso,
            fiebre, empeoramiento rápido o sangrado abundante, solicite atención médica urgente. Esta web no ofrece
            diagnóstico ni atención de urgencias.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section id="enfoque" className="py-20 lg:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="relative">
          <img
            src={team}
            alt="Equipo quirúrgico trabajando conjuntamente en quirófano"
            loading="lazy"
            width={989}
            height={1193}
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute bottom-0 left-0 bg-primary px-7 py-6 text-primary-foreground">
            <p className="eyebrow text-brass-soft">Un proceso compartido</p>
            <p className="mt-2 font-display text-xl">Escuchar · valorar · decidir</p>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Mi enfoque"
            title={
              <>
                La mejor decisión empieza con una <em>buena valoración.</em>
              </>
            }
            intro="Cada problema quirúrgico es distinto. Por eso, la información y la toma de decisiones deben ajustarse a cada paciente."
          />
          <ol className="mt-10">
            {principles.map((item, index) => (
              <li key={item.title} className="flex gap-6 border-t border-border py-6">
                <span className="font-display text-2xl text-brass">0{index + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-primary">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Profile() {
  return (
    <section id="perfil" className="bg-surface py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <SectionHeading
            eyebrow="Perfil profesional"
            title={
              <>
                Dr. Juan Antonio
                <br />
                <em>Díaz Milanés</em>
              </>
            }
          />
          <p className="mt-5 text-base text-muted-foreground">{doctor.specialty}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Cirugía colorrectal", "Coloproctología", "Cirugía laparoscópica", "Cirugía digestiva"].map((tag) => (
              <span key={tag} className="border border-border bg-card px-3 py-2 text-xs font-medium text-primary">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start gap-3 text-sm font-semibold text-primary">
            <a
              href={doctor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-brass pb-1 transition-colors hover:text-brass"
            >
              Perfil profesional en LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={doctor.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-brass pb-1 transition-colors hover:text-brass"
            >
              Instagram · {doctor.instagramHandle} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div>
          <p className="font-display text-2xl leading-snug text-primary sm:text-3xl">
            Cirujano general con especial dedicación a la coloproctología y a la cirugía colorrectal.
          </p>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Entiendo la medicina como una combinación de conocimiento científico y cercanía humana. Escuchar,
              acompañar y resolver las dudas de cada paciente de forma clara y comprensible es una parte fundamental de
              mi trabajo.
            </p>
            <p>
              Me motiva contribuir a mejorar la calidad de vida de las personas, especialmente ante problemas que
              pueden afectar de forma importante al bienestar diario y que a veces cuesta consultar.
            </p>
          </div>
          <h3 className="eyebrow mt-12 text-brass">Formación académica</h3>
          <ul className="mt-4">
            {education.map((item) => (
              <li key={item} className="border-t border-border py-4 text-sm leading-relaxed text-foreground/85">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Timeline({ title, items }: { title: string; items: typeof clinicalCareer }) {
  return (
    <div>
      <h3 className="eyebrow text-brass-soft">{title}</h3>
      <ol className="mt-6 border-l border-primary-foreground/15">
        {items.map((item) => (
          <li key={item.place} className="relative pb-9 pl-7 last:pb-0">
            <span className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-brass" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wider text-brass-soft uppercase">{item.period}</p>
            <p className="mt-2 font-display text-xl leading-snug text-primary-foreground">{item.place}</p>
            <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Career() {
  return (
    <section id="trayectoria" className="bg-primary py-20 text-primary-foreground lg:py-28">
      <div className="container-site">
        <SectionHeading
          onDark
          eyebrow="Trayectoria profesional"
          title={
            <>
              Experiencia clínica, <em>docencia e investigación.</em>
            </>
          }
          intro="Una trayectoria desarrollada en distintos servicios de Cirugía General y del Aparato Digestivo, junto con actividad docente y participación en investigación clínica e innovación quirúrgica."
        />
        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Timeline title="Experiencia asistencial" items={clinicalCareer} />
          <Timeline title="Docencia e investigación" items={academicCareer} />
        </div>
      </div>
    </section>
  );
}

export function Endoanal() {
  return (
    <section id="ecografia-endoanal" className="py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Experiencia en coloproctología"
            title={
              <>
                Ecografía <em>endoanal.</em>
              </>
            }
            intro="Diagnóstico ecográfico especializado del canal anal y la región perianal."
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            La ecografía endoanal permite obtener imágenes del canal anal en 360° y en tiempo real, aportando
            información relevante para el estudio de distintas enfermedades anorrectales.
          </p>
          <a
            href={endoanalSource}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 border-b border-brass pb-1 text-sm font-semibold text-primary transition-colors hover:text-brass"
          >
            Leer la noticia de Quirónsalud · 12 de mayo de 2021 <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div className="bg-surface p-8">
          <p className="font-display text-6xl text-brass">360°</p>
          <p className="mt-2 text-sm text-muted-foreground">Imagen del canal anal en tiempo real</p>
          <ul className="mt-8">
            {endoanalUses.map((item) => (
              <li key={item.title} className="border-t border-border py-4">
                <p className="text-sm font-semibold text-primary">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const activity = [
  {
    image: liver,
    alt: "Modelo anatómico tridimensional del hígado junto al equipo en quirófano",
    tag: "Planificación quirúrgica · 2022",
    title: "Modelos 3D y cirugía hepática",
    text: "Planificación de cirugía hepática con un modelo de bioimpresión 3D, ejemplo del potencial de los modelos anatómicos personalizados para preparar procedimientos complejos.",
  },
  {
    image: team,
    alt: "Equipo quirúrgico durante una intervención",
    tag: "Trabajo en equipo · Cáceres",
    title: "Cirugía laparoscópica y proctología",
    text: "La actividad quirúrgica es siempre un trabajo de equipo. La coordinación entre profesionales es esencial para una atención segura y de calidad.",
  },
  {
    image: training,
    alt: "Acreditación de asistente a una actividad formativa de cirugía laparoscópica",
    tag: "Formación continuada · 2021",
    title: "Actualización en cirugía laparoscópica",
    text: "Participación en actividades de formación en el Hospital Universitario Río Hortega, orientadas a mantener una práctica basada en el aprendizaje continuo.",
  },
];

export function Activity_() {
  return (
    <section id="actividad" className="bg-surface py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Actividad profesional"
          title={
            <>
              Cirugía, planificación <em>e innovación.</em>
            </>
          }
          intro="Algunos momentos compartidos en mi perfil profesional, que reflejan el trabajo en equipo, la formación continuada y el interés por incorporar nuevas herramientas a la práctica quirúrgica."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {activity.map((item) => (
            <article key={item.title} className="bg-card">
              <img src={item.image} alt={item.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="p-6">
                <p className="eyebrow text-brass">{item.tag}</p>
                <h3 className="mt-3 font-display text-xl leading-snug text-primary">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <a
          href={doctor.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
        >
          Seguir en Instagram · {doctor.instagramHandle} <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function Research() {
  return (
    <section id="investigacion" className="py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Actividad científica"
          title={
            <>
              Publicaciones y <em>contribuciones.</em>
            </>
          }
        />
        <p className="mt-10 max-w-3xl font-display text-2xl leading-snug text-primary sm:text-3xl">
          {publicationsSummary.lead}
        </p>
        <ul className="mt-10 grid gap-px border border-border bg-border md:grid-cols-2">
          {publicationsSummary.groups.map((item) => (
            <li key={item.title} className="bg-card p-7">
              <h3 className="eyebrow text-brass">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
