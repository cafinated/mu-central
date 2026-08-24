export const ALLOWED_EMAIL_DOMAIN =
  process.env.NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN ?? "mastersunion.org";

export function isAllowedCollegeEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1];
  return domain === ALLOWED_EMAIL_DOMAIN.toLowerCase();
}
