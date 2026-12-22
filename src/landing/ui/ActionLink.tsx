"use client";
import { LandingLink } from "../lib/link";
import { ui } from "../lib/ui";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
export function ActionLink({ href, children, className = ui.key_value_2, }: {
    href: string;
    children: ReactNode;
    className?: string;
}) {
    return (<LandingLink className={(ui.key_button + className + ui.key_value_2)} href={href}>
      {children}<ArrowRight size={18} strokeWidth={1.8} aria-hidden="true"/>
    </LandingLink>);
}
