import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-card-border py-16 text-center">
      <div className="rounded-2xl bg-gradient-to-br from-violet-600/10 to-pink-500/10 p-4">
        <Icon className="h-8 w-8 text-violet-500" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-xs text-sm text-neutral-500 dark:text-neutral-400">
        {description}
      </p>
    </div>
  );
}
