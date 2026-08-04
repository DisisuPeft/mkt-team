"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import Container from "../ui/Container";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import FadeIn from "../ui/FadeIn";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          style={{ y: blobY }}
          className="absolute -top-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-primary/[0.08] blur-3xl"
        />
        <motion.div
          style={{ y: blobY2 }}
          className="absolute bottom-0 -left-32 h-[24rem] w-[24rem] rounded-full bg-zinc-900/[0.04] blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <Container className="relative z-10 pt-32 pb-24">
        <FadeIn>
          <Badge className="mb-8">Departamento de Mercadotecnia</Badge>
        </FadeIn>

        <AnimatedTitle
          text="Marketing es el sistema que conecta cada idea con cada resultado."
          level="h1"
          className="max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-tight text-zinc-900"
        />

        <FadeIn delay={0.3}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-600 md:text-xl">
            No hacemos únicamente diseños. Diseñamos, producimos, medimos y
            automatizamos cada punto de contacto entre la empresa y las personas
            a las que sirve.
          </p>
        </FadeIn>

        <FadeIn delay={0.45}>
          <div className="mt-12">
            <a
              href="#mission"
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              Explorar
              <motion.span
                className="inline-flex"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: EASE }}
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </a>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
