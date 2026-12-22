"use client";


import { useRef, type ReactNode } from "react";
import { useLandingMotion } from "../lib/motion";
export function PageMotion({ children }: {
    children: ReactNode;
}) {
    const root = useRef<HTMLDivElement>(null);
    useLandingMotion(root);
    return <div ref={root} className="site-shell">{children}</div>;
}
