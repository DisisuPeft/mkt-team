"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import Reveal, { itemVariants } from "../ui/Reveal";
import { ecosystem } from "@/lib/marketing/ecosystem";
import type { EcosystemNode } from "@/lib/marketing/types";

const EASE = [0.16, 1, 0.3, 1] as const;
const RADIUS = 40;

function polarPosition(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: 50 + RADIUS * Math.cos(angle),
    y: 50 + RADIUS * Math.sin(angle),
  };
}

function OrbitNode({
  node,
  index,
  total,
}: {
  node: EcosystemNode;
  index: number;
  total: number;
}) {
  const [active, setActive] = useState(false);
  const { x, y } = polarPosition(index, total);
  const Icon = node.icon;

  return (
    <div
      className="absolute z-10"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
    >
      <button
        type="button"
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="flex flex-col items-center gap-2 rounded-2xl p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 shadow-sm transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-medium text-zinc-600">{node.label}</span>
      </button>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="absolute left-1/2 top-full z-20 mt-2 w-48 -translate-x-1/2 rounded-xl border border-zinc-200 bg-white p-3 text-center text-xs leading-relaxed text-zinc-600 shadow-lg"
          >
            {node.description}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Ecosystem() {
  const total = ecosystem.length;

  return (
    <Section id="ecosystem" tone="light">
      <Badge className="mb-8">Nuestro ecosistema</Badge>
      <AnimatedTitle
        text="Marketing no es un organigrama. Es un sistema conectado."
        level="h2"
        className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl"
      />

      <div className="relative mx-auto mt-20 hidden aspect-square w-full max-w-xl lg:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {ecosystem.map((node, index) => {
            const { x, y } = polarPosition(index, total);
            return (
              <motion.line
                key={node.id}
                x1={50}
                y1={50}
                x2={x}
                y2={y}
                stroke="var(--border)"
                strokeWidth={0.3}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: index * 0.06, ease: EASE }}
              />
            );
          })}
        </svg>

        <div className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-zinc-900 text-center text-white shadow-lg">
          <span className="text-sm font-semibold">Marketing</span>
        </div>

        {ecosystem.map((node, index) => (
          <OrbitNode key={node.id} node={node} index={index} total={total} />
        ))}
      </div>

      <Reveal
        as="ul"
        className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden"
      >
        {ecosystem.map((node) => (
          <motion.li
            key={node.id}
            variants={itemVariants}
            className="list-none rounded-2xl border border-zinc-200 bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-900">
                <node.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-semibold text-zinc-900">{node.label}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">{node.description}</p>
          </motion.li>
        ))}
      </Reveal>
    </Section>
  );
}
