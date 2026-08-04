"use client";

import { motion } from "framer-motion";
import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import Reveal, { itemVariants } from "../ui/Reveal";
import { workflow } from "@/lib/marketing/workflow";

export default function Workflow() {
  return (
    <Section id="workflow" tone="soft">
      <Badge className="mb-8">Cómo trabajamos</Badge>
      <AnimatedTitle
        text="Un flujo, no una lista de pendientes."
        level="h2"
        className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl"
      />

      <div className="relative mt-20">
        <div
          className="absolute left-0 right-0 top-6 hidden h-px bg-zinc-200 lg:block"
          aria-hidden="true"
        />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "left" }}
          className="absolute left-0 right-0 top-6 hidden h-px bg-primary/50 lg:block"
          aria-hidden="true"
        />

        <Reveal
          as="ul"
          className="relative grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7"
        >
          {workflow.map((step) => (
            <motion.li key={step.id} variants={itemVariants} className="relative list-none">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 shadow-sm">
                <step.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-medium uppercase tracking-[0.15em] text-zinc-400">
                {String(step.order).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-zinc-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{step.description}</p>
            </motion.li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
