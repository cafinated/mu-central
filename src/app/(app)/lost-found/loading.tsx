import { Skeleton } from "@/components/skeleton";

export default function LostFoundLoading() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-16 pt-6">
      <Skeleton className="h-9 w-48" />
      <Skeleton className="mt-2 h-5 w-72" />
      <Skeleton className="mt-6 h-10 w-40 rounded-full" />

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-72 rounded-2xl" />
        ))}
      </div>
    </main>
  );
}
