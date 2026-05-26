import Link from "next/link";
import Image from "next/image";

type BrandLogoProps = {
  href?: string;
  compact?: boolean;
};

export function BrandLogo({ href = "/", compact = false }: BrandLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-3">
      <Image src="/logo.png" alt="CIAD" width={64} height={64} />
      <span className="grid leading-none">
        <span className="font-display text-xl font-bold text-brand-forest">
          CIAD
        </span>
        {compact ? null : (
          <span className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">
            Aprende creando
          </span>
        )}
      </span>
    </span>
  );

  return (
    <Link aria-label="CIAD" className="inline-flex" href={href}>
      {content}
    </Link>
  );
}

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 120 120"
    >
      <circle cx="60" cy="18" fill="#5548FF" r="8" />
      <path
        d="M34 31C43 47 76 47 86 31"
        stroke="#5548FF"
        strokeLinecap="round"
        strokeWidth="12"
      />

      <circle cx="98" cy="49" fill="#09CEAA" r="8" />
      <path
        d="M85 33C73 52 78 78 95 89"
        stroke="#09CEAA"
        strokeLinecap="round"
        strokeWidth="12"
      />

      <circle cx="76" cy="96" fill="#F8BE49" r="8" />
      <path
        d="M88 74C64 71 43 86 43 109"
        stroke="#F8BE49"
        strokeLinecap="round"
        strokeWidth="12"
      />

      <circle cx="32" cy="91" fill="#FF4266" r="8" />
      <path
        d="M43 104C42 82 27 70 8 73"
        stroke="#FF4266"
        strokeLinecap="round"
        strokeWidth="12"
      />

      <circle cx="20" cy="50" fill="#9A66FE" r="8" />
      <path
        d="M14 79C34 70 38 48 27 32"
        stroke="#9A66FE"
        strokeLinecap="round"
        strokeWidth="12"
      />
    </svg>
  );
}
