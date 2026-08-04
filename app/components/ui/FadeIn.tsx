"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const directions = {
  up: { x: 0, y: 24 },
  down: { x: 0, y: -24 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
  none: { x: 0, y: 0 },
} as const;

export default function FadeIn({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  blur = false,
  className = "",
}: {
  children: React.ReactNode;
  direction?: keyof typeof directions;
  delay?: number;
  duration?: number;
  blur?: boolean;
  className?: string;
}) {
  const { x, y } = directions[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
