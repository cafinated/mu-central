import type {
  MarketplaceCategory,
  MarketplaceCondition,
  NoticeCategory,
} from "@/lib/types";

export const ALLOWED_EMAIL_DOMAIN =
  process.env.NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN ?? "mastersunion.org";

export function isAllowedCollegeEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1];
  return domain === ALLOWED_EMAIL_DOMAIN.toLowerCase();
}

export const NOTICE_CATEGORIES: { value: NoticeCategory; label: string }[] = [
  { value: "academic", label: "Academic" },
  { value: "events", label: "Events" },
  { value: "urgent", label: "Urgent" },
  { value: "general", label: "General" },
];

export const NOTICE_CATEGORY_LABELS: Record<NoticeCategory, string> = {
  academic: "Academic",
  events: "Events",
  urgent: "Urgent",
  general: "General",
};

export const NOTICE_CATEGORY_STYLES: Record<NoticeCategory, string> = {
  academic:
    "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  events:
    "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  urgent: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  general:
    "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
};

export const MARKETPLACE_CATEGORIES: {
  value: MarketplaceCategory;
  label: string;
}[] = [
  { value: "books", label: "Books" },
  { value: "electronics", label: "Electronics" },
  { value: "furniture", label: "Furniture" },
  { value: "other", label: "Other" },
];

export const MARKETPLACE_CATEGORY_LABELS: Record<MarketplaceCategory, string> = {
  books: "Books",
  electronics: "Electronics",
  furniture: "Furniture",
  other: "Other",
};

export const MARKETPLACE_CONDITIONS: {
  value: MarketplaceCondition;
  label: string;
}[] = [
  { value: "new", label: "New" },
  { value: "like_new", label: "Like New" },
  { value: "used", label: "Used" },
];

export const MARKETPLACE_CONDITION_LABELS: Record<MarketplaceCondition, string> = {
  new: "New",
  like_new: "Like New",
  used: "Used",
};

export const YEAR_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "5th Year",
];

export function sanitizeSearchTerm(term: string): string {
  return term.trim().replace(/[,()%]/g, "");
}

export function formatPriceINR(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
