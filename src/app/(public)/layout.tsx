import Link from "next/link";
import { Suspense } from "react";
import { PublicHeader } from "@/components/layout/public-header";
import { BrandMark } from "@/components/ui/brand-mark";

function PublicHeaderFallback() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-surface-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandMark href="/" size="md" />
        <div className="h-9 w-36 rounded-lg bg-surface-subtle" aria-hidden="true" />
      </div>
    </header>
  );
}

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Suspense fallback={<PublicHeaderFallback />}>
        <PublicHeader />
      </Suspense>
      <div className="flex-1">{children}</div>
      <footer className="border-t border-outline bg-surface-card px-4 py-6 text-sm text-on-surface-muted sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <p>TryCatchers · Turnos simples, atención cercana.</p>
          <Link href="/panel" className="font-medium transition-colors hover:text-on-surface">
            Acceso al panel
          </Link>
        </div>
      </footer>
    </div>
  );
}
