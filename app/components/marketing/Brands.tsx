"use client";

import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import Reveal, { itemVariants } from "../ui/Reveal";
import { motion } from "framer-motion";
import { brands } from "@/lib/marketing/brands";

export default function Brands() {
  return (
    <Section id="brands" tone="light">
      <Badge className="mb-8">Marcas</Badge>
      <AnimatedTitle
        text="Marcas con las que hemos construido."
        level="h2"
        className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl"
      />

      <Reveal
        as="ul"
        className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-4"
      >
        {brands.map((brand) => (
          <motion.li
            key={brand.id}
            variants={itemVariants}
            className="flex list-none items-center justify-center bg-white px-6 py-10"
          >
            <span className="text-xl font-semibold tracking-tight text-zinc-300 transition-colors duration-300 hover:text-primary">
              {brand.name}
            </span>
          </motion.li>
        ))}
      </Reveal>
    </Section>
  );
}
