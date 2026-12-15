import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function ActionLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={`button ${className}`} href={href}>
      {children}<ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}
