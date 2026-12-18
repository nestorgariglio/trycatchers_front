import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { AlertCircleIcon, ArrowLeftIcon } from "@/components/ui/icons";

interface AuthCardShellProps {
  title: string;
  subtitle: string;
  error?: string | null;
  footerPrompt: string;
  footerLinkLabel: string;
  footerLinkHref: string;
  children: ReactNode;
}

export function AuthCardShell({
  title,
  subtitle,
  error,
  footerPrompt,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthCardShellProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-12">
      <div className="mb-7">
        <BrandMark href="/" size="lg" />
      </div>

      <section className="w-full max-w-md rounded-xl border border-outline bg-surface-card p-6 sm:p-8">
        <header>
          <h1 className="font-headline text-2xl font-bold tracking-tight text-on-surface">
            {title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-on-surface-muted">{subtitle}</p>
        </header>

        {error ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-lg border border-error/25 bg-error-container px-3.5 py-3 text-sm text-on-error-container"
          >
            <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        <div className="mt-6">{children}</div>

        <footer className="mt-6 border-t border-outline pt-5 text-center text-sm text-on-surface-muted">
          {footerPrompt}{" "}
          <Link
            href={footerLinkHref}
            className="font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            {footerLinkLabel}
          </Link>
        </footer>
      </section>

      <div className="mt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-on-surface-muted transition-colors hover:text-on-surface"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Volver al catálogo de servicios</span>
        </Link>
      </div>
    </main>
  );
}
