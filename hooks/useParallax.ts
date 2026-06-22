"use client";

import { useEffect, useState } from "react";

interface UseParallaxOptions {
  speed?: number;
  maxOffset?: number;
}

export function useParallax(options: UseParallaxOptions = {}) {
  const { speed = 0.35, maxOffset = 120 } = options;
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setOffset(Math.min(y * speed, maxOffset));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed, maxOffset]);

  return offset;
}
