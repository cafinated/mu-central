import { Skeleton } from "@/components/skeleton";

export default function HomeLoading() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-16 pt-6 sm:pt-10">
      <Skeleton className="h-9 w-72" />
      <Skeleton className="mt-2 h-5 w-96" />

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-2 md:auto-rows-fr">
        <Skeleton className="h-56 rounded-3xl md:row-span-2 md:h-full" />
        <Skeleton className="h-56 rounded-3xl" />
        <Skeleton className="h-56 rounded-3xl" />
      </div>
    </main>
  );
}
