import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  titleEn: string;
  description: string;
  className?: string;
  children: ReactNode;
}

export function FeatureCard({
  title,
  titleEn,
  description,
  className,
  children,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        "reveal-on-scroll flex flex-col justify-between gap-10 rounded-xl bg-card p-6 text-card-foreground sm:p-8",
        className,
      )}
    >
      <div aria-hidden="true" className="flex min-h-32 flex-1 flex-col justify-center">
        {children}
      </div>
      <div>
        <h3 className="text-xl font-bold sm:text-2xl">
          {title}{" "}
          <span lang="en" className="inline-block text-base font-medium text-muted-foreground">
            ({titleEn})
          </span>
        </h3>
        <p className="mt-3 max-w-[34em] text-balance leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </article>
  );
}
