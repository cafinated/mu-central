import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 py-12 text-center">
      <h1 className="font-display text-2xl font-bold">
        Confirmation link invalid or expired
      </h1>
      <p className="mt-2 text-sm text-neutral-500">
        Please try signing up or logging in again.
      </p>
      <Link
        href="/login"
        className="mt-6 font-medium text-violet-600 dark:text-violet-400"
      >
        Back to login
      </Link>
    </main>
  );
}
