"use client";

import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

type MagneticWrapProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

export function MagneticWrap({
  children,
  className,
  strength = 0.28,
}: MagneticWrapProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLDivElement>({
    strength,
  });

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn("inline-block will-change-transform", className)}
      style={{ transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      {children}
    </motion.div>
  );
}
