"use client";

import { cn } from "@/lib/utils";
import { useScrollToSection } from "@/hooks/useScrollProvider";

type AnchorLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  "aria-current"?: boolean | "page" | "step" | "location" | "date" | "time";
};

export function AnchorLink({
  href,
  children,
  className,
  onClick,
  "aria-current": ariaCurrent,
}: AnchorLinkProps) {
  const scrollToSection = useScrollToSection();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToSection(href);
      onClick?.();
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={cn(className)}
      aria-current={ariaCurrent}
    >
      {children}
    </a>
  );
}
