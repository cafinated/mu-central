import Link from "next/link";

export function CategoryPill({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        active
          ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-sm"
          : "border border-card-border bg-card text-neutral-600 hover:border-violet-400 dark:text-neutral-300"
      }`}
    >
      {label}
    </Link>
  );
}
