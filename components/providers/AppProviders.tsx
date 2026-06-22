"use client";

import { ScrollProvider } from "@/hooks/useScrollProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <ScrollProvider>{children}</ScrollProvider>;
}
