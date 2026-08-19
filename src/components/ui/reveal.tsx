"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  "aria-hidden"?: boolean;
  as?: "div" | "li";
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "none";
  distance?: number;
  duration?: number;
  mode?: "mount" | "view";
  once?: boolean;
};

const editorialEase = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  "aria-hidden": ariaHidden,
  as = "div",
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 16,
  duration = 0.55,
  mode = "view",
  once = true,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const safeDistance = Math.min(Math.max(distance, 0), 20);
  const safeDelay = Math.min(Math.max(delay, 0), 0.3);
  const safeDuration = Math.min(Math.max(duration, 0.45), 0.65);
  const offset = shouldReduceMotion || direction === "none"
    ? 0
    : direction === "up"
      ? safeDistance
      : -safeDistance;
  const hidden = { opacity: 0, y: offset };
  const visible = { opacity: 1, y: 0 };
  const transition = {
    delay: shouldReduceMotion ? 0 : safeDelay,
    duration: shouldReduceMotion ? 0 : safeDuration,
    ease: editorialEase,
  };
  const sharedProps = {
    animate: mode === "mount" ? visible : undefined,
    "aria-hidden": ariaHidden,
    className: cn(className),
    "data-reveal": "",
    initial: shouldReduceMotion ? false : hidden,
    transition,
    viewport: { amount: 0.15, margin: "0px 0px -10% 0px", once },
    whileInView: mode === "view" ? visible : undefined,
  };

  if (as === "li") {
    return <motion.li {...sharedProps}>{children}</motion.li>;
  }

  return <motion.div {...sharedProps}>{children}</motion.div>;
}
