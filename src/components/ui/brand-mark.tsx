import Link from "next/link";

interface BrandMarkProps {
  href?: string;
  size?: "md" | "lg";
}

export function BrandMark({ href = "/", size = "md" }: BrandMarkProps) {
  const iconBoxClass =
    size === "lg" ? "h-9 w-9 rounded-lg text-sm" : "h-8 w-8 rounded-lg text-xs";
  const textClass = size === "lg" ? "text-xl" : "text-lg";

  return (
    <Link
      href={href}
      aria-label="TryCatchers"
      className="inline-flex items-center gap-2.5 focus:outline-none"
    >
      <span
        className={`flex items-center justify-center bg-primary font-headline font-bold tracking-tight text-white ${iconBoxClass}`}
      >
        TC
      </span>
      <span className={`font-headline font-bold tracking-tight text-on-surface ${textClass}`}>
        TryCatchers
      </span>
    </Link>
  );
}
