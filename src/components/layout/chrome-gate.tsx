"use client";
import { usePathname } from "next/navigation";
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const p = usePathname();
  if (p.startsWith("/nexflow") || p.startsWith("/admin")) return null;
  return <>{children}</>;
}
