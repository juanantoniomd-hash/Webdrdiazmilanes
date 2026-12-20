import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  onDark?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, onDark = false, className }: Props) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className={cn("eyebrow flex items-center gap-3", onDark ? "text-brass-soft" : "text-brass")}>
        <span className="h-px w-8 bg-brass" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-5 text-4xl leading-[1.1] sm:text-5xl [&_em]:text-brass",
          onDark ? "text-primary-foreground" : "text-primary",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p className={cn("mt-5 text-base leading-relaxed", onDark ? "text-primary-foreground/70" : "text-muted-foreground")}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
