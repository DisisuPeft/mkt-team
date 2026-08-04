"use client";

import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import Reveal, { itemVariants } from "../ui/Reveal";
import { motion } from "framer-motion";
import { methodology } from "@/lib/marketing/methodology";

export default function Methodology() {
  return (
    <Section id="methodology" tone="soft">
      <Badge className="mb-8">Nuestra metodología</Badge>
      <AnimatedTitle
        text="Así nace una campaña, de principio a fin."
        level="h2"
        className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl"
      />

      <Reveal
        as="ul"
        className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6"
      >
        {methodology.map((step) => (
          <motion.li
            key={step.id}
            variants={itemVariants}
            className="w-[260px] shrink-0 snap-start list-none"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold text-zinc-300">
                {String(step.order).padStart(2, "0")}
              </span>
              <div className="h-px flex-1 bg-zinc-200" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-zinc-900">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{step.description}</p>
          </motion.li>
        ))}
      </Reveal>
    </Section>
  );
}
