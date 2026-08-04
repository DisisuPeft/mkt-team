import Section from "../ui/Section";
import Badge from "../ui/Badge";
import AnimatedTitle from "../ui/AnimatedTitle";
import FadeIn from "../ui/FadeIn";

export default function Mission() {
  return (
    <Section id="mission" tone="light">
      <Badge className="mb-8">Nuestra misión</Badge>

      <AnimatedTitle
        text="Existimos para que la empresa nunca dependa del azar para ser entendida."
        level="h2"
        className="max-w-4xl text-4xl font-semibold leading-[1.15] tracking-tight text-zinc-900 md:text-5xl lg:text-6xl"
      />

      <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-16">
        <FadeIn delay={0.1}>
          <p className="text-lg leading-relaxed text-zinc-600 md:text-xl">
            Cada producto, cada programa y cada logro necesita traducirse en un
            mensaje claro para la persona correcta, en el momento correcto.
            Ese es el trabajo que hace posible todo lo demás.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-lg leading-relaxed text-zinc-600 md:text-xl">
            No medimos nuestro trabajo en piezas entregadas, sino en decisiones
            que se toman mejor gracias a lo que comunicamos, automatizamos y
            aprendimos en el camino.
          </p>
        </FadeIn>
      </div>
    </Section>
  );
}
