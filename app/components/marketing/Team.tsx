import Image from "next/image";
import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import Reveal from "../ui/Reveal";
import AnimatedCard from "../ui/AnimatedCard";
import { team } from "@/lib/marketing/team";

export default function Team() {
  return (
    <Section id="team" tone="soft">
      <Badge className="mb-8">Conoce al equipo</Badge>
      <AnimatedTitle
        text="Las personas detrás del sistema."
        level="h2"
        className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl"
      />

      <Reveal
        as="ul"
        className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {team.map((member) => (
          <li key={member.id} className="list-none">
            <AnimatedCard className="group relative overflow-hidden border border-zinc-200 bg-white p-6">
              <div className="relative h-56 w-full overflow-hidden rounded-xl bg-zinc-100">
                <Image
                  src={member.photo}
                  alt={`Fotografía de ${member.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-zinc-900">{member.name}</h3>
              <p className="text-sm font-medium text-primary">{member.role}</p>
              <p className="mt-1 text-sm text-zinc-500">{member.specialty}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                &ldquo;{member.quote}&rdquo;
              </p>
            </AnimatedCard>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
