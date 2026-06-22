interface PremiumBackgroundProps {
  className?: string;
  children?: React.ReactNode;
}

export function PremiumBackground({
  className = "",
  children,
}: PremiumBackgroundProps) {
  return (
    <div className={`premium-bg flex min-h-screen flex-col ${className}`}>
      <div className="noise-overlay z-0" aria-hidden="true" />
      <div className="relative z-[1] flex flex-1 flex-col">{children}</div>
    </div>
  );
}
