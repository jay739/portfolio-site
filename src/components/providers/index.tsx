"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {/*
        globals.css already disables CSS transitions under
        prefers-reduced-motion, but framer-motion animates in JavaScript and
        ignores that entirely, which left every motion component in the app
        uncovered. reducedMotion="user" makes all of them honour the OS
        setting in one place, rather than threading useReducedMotion through
        each component.
      */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
