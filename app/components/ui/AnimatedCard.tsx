"use client";

import { motion } from "framer-motion";
import { itemVariants } from "./Reveal";

export default function AnimatedCard({
  children,
  className = "",
  lift = true,
}: {
  children: React.ReactNode;
  className?: string;
  lift?: boolean;
}) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={
        lift
          ? { y: -6, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }
          : undefined
      }
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
