import { Search } from "lucide-react";

export function SearchBar({
  action,
  placeholder,
  defaultValue,
  hiddenParams,
}: {
  action: string;
  placeholder: string;
  defaultValue?: string;
  hiddenParams?: Record<string, string | undefined>;
}) {
  return (
    <form action={action} method="GET" className="relative w-full sm:max-w-xs">
      {Object.entries(hiddenParams ?? {}).map(([key, value]) =>
        value ? (
          <input key={key} type="hidden" name={key} value={value} />
        ) : null,
      )}
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
      <input
        type="text"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full rounded-full border border-card-border bg-card py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-violet-500"
      />
    </form>
  );
}
