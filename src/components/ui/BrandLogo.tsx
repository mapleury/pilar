type LogoSize = "sm" | "md" | "lg";

const ICON_SIZES: Record<LogoSize, string> = {
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

const TEXT_SIZES: Record<LogoSize, string> = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

interface BrandLogoProps {
  showText?: boolean;
  size?: LogoSize;
}

export function BrandLogo({ showText = true, size = "md" }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src="/assets/logo-pilar.svg"
        alt="Logo Pilar"
        className={`${ICON_SIZES[size]} object-contain`}
      />
      {showText && (
        <span className={`font-bold tracking-tight text-slate-900 ${TEXT_SIZES[size]}`}>
          Pilar
        </span>
      )}
    </span>
  );
}
