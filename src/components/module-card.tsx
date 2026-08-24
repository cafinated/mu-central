import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

type ModuleCardProps = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
};

export function ModuleCard({
  href,
  title,
  description,
  icon: Icon,
  className,
}: ModuleCardProps) {
  return (
    <Link
      href={href}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-card-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${className ?? ""}`}
    >
      <div>
        <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 p-3 shadow-lg shadow-violet-500/20">
          <Icon className="h-6 w-6 text-white" strokeWidth={2} />
        </div>
        <h2 className="mt-5 font-display text-xl font-semibold sm:text-2xl">
          {title}
        </h2>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 sm:text-base">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-1 text-sm font-medium text-violet-600 dark:text-violet-400">
        Explore
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/0 to-pink-500/0 opacity-0 transition-opacity duration-300 group-hover:from-violet-600/5 group-hover:to-pink-500/5 group-hover:opacity-100" />
    </Link>
  );
}
