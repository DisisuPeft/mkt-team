"use client";

import { ArrowUp } from "lucide-react";
import Section from "../ui/Section";
import Container from "../ui/Container";
import AnimatedTitle from "../ui/AnimatedTitle";
import FadeIn from "../ui/FadeIn";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Section tone="dark" className="text-center">
        <AnimatedTitle
          text="El marketing que funciona no se nota. Se siente en cada resultado."
          level="h2"
          className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-zinc-50 md:text-5xl lg:text-6xl"
        />

        <FadeIn delay={0.3}>
          <button
            type="button"
            onClick={scrollToTop}
            className="group mt-12 inline-flex items-center gap-2 rounded-full border border-zinc-700 px-6 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
          >
            Volver arriba
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </FadeIn>
      </Section>

      <footer className="border-t border-zinc-800 bg-zinc-950 py-8">
        <Container className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
          <p>Departamento de Marketing</p>
          <p>&copy; {new Date().getFullYear()} Grupo Farrera</p>
        </Container>
      </footer>
    </>
  );
}
