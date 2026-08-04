"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import Reveal from "../ui/Reveal";
import AnimatedCard from "../ui/AnimatedCard";
import { impact } from "@/lib/marketing/impact";

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("es-MX")}
      {suffix}
    </span>
  );
}

export default function Impact() {
  return (
    <Section id="impact" tone="dark">
      <Badge className="mb-8">Nuestro impacto</Badge>
      <AnimatedTitle
        text="El trabajo se sostiene en resultados, no en horas."
        level="h2"
        className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-50 md:text-5xl"
      />
      <p className="mt-4 max-w-xl text-sm text-zinc-500">
        Cifras de referencia — se actualizan con datos reales del departamento.
      </p>

      <Reveal
        as="ul"
        className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6"
      >
        {impact.map((metric) => (
          <li key={metric.id} className="list-none">
            <AnimatedCard
              lift={false}
              className="border-zinc-800 bg-zinc-900 p-6 lg:p-8"
            >
              <metric.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <p className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 lg:text-4xl">
                <Counter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-1 text-sm text-zinc-400">{metric.label}</p>
            </AnimatedCard>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
