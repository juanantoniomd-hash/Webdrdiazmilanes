import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { doctor } from "@/content/site";
import { legalUpdated, owner, ownerFieldOrder, ownerLabels, type OwnerField } from "@/content/legal";

import { SiteFooter } from "./Contact";
import { Monogram } from "./SiteHeader";

/** Muestra un dato del titular o, si falta, un hueco resaltado. */
export function OwnerValue({ field }: { field: OwnerField }) {
  const value = owner[field];
  if (value) return <span className="font-medium text-primary">{value}</span>;
  return (
    <mark className="bg-brass-soft/50 px-1.5 py-0.5 text-sm font-medium text-primary">
      [Pendiente: {ownerLabels[field].toLowerCase()}]
    </mark>
  );
}

export function OwnerTable() {
  return (
    <dl className="mt-5 border-b border-border">
      {ownerFieldOrder.map((field) => (
        <div key={field} className="grid gap-1 border-t border-border py-3.5 sm:grid-cols-[15rem_minmax(0,1fr)]">
          <dt className="text-sm text-muted-foreground">{ownerLabels[field]}</dt>
          <dd className="text-sm">
            <OwnerValue field={field} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl text-primary sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/85 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}

export function LegalLayout({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-border bg-background">
        <div className="container-site flex h-20 items-center justify-between gap-6">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${doctor.name}, inicio`}>
            <Monogram />
            <span className="min-w-0 leading-tight">
              <strong className="block truncate text-sm font-semibold text-primary">{doctor.name}</strong>
              <span className="block truncate text-xs text-muted-foreground">{doctor.specialty}</span>
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-brass"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Volver a la web</span>
            <span className="sm:hidden">Volver</span>
          </Link>
        </div>
      </header>
      <main className="py-16 lg:py-24">
        <article className="container-site max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-brass">
            <span className="h-px w-8 bg-brass" aria-hidden="true" />
            Información legal
          </p>
          <h1 className="mt-5 text-4xl leading-[1.1] text-primary sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>
          <p className="mt-3 text-sm text-muted-foreground">Última actualización: {legalUpdated}.</p>
          {children}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
