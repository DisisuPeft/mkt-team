import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import Reveal from "../ui/Reveal";
import AnimatedCard from "../ui/AnimatedCard";
import { capabilities } from "@/lib/marketing/capabilities";

export default function Capabilities() {
  return (
    <Section id="capabilities" tone="light">
      <Badge className="mb-8">Lo que construimos</Badge>
      <AnimatedTitle
        text="Capacidades reales, no promesas."
        level="h2"
        className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl"
      />

      <Reveal
        as="ul"
        className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {capabilities.map((capability) => (
          <li key={capability.id} className="list-none">
            <AnimatedCard
              lift={false}
              className="group flex flex-col items-center gap-3 border border-zinc-200 bg-white px-4 py-8 text-center hover:border-zinc-300"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <capability.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-zinc-700">{capability.label}</span>
            </AnimatedCard>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
