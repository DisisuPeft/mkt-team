"use client";

import { motion, type Variants } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};

const word: Variants = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};

const tags = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
} as const;

export default function AnimatedTitle({
  text,
  level = "h2",
  className = "",
}: {
  text: string;
  level?: keyof typeof tags;
  className?: string;
}) {
  const Tag = tags[level];
  const words = text.split(" ");

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={container}
    >
      <Tag className={className}>
        {words.map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-1 align-top">
              <motion.span variants={word} className="inline-block">
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
