import Container from "./Container";

const tones = {
  light: "bg-white text-zinc-900",
  soft: "bg-zinc-50 text-zinc-900",
  dark: "bg-zinc-950 text-zinc-50",
} as const;

export default function Section({
  id,
  tone = "light",
  children,
  className = "",
  containerClassName = "",
}: {
  id?: string;
  tone?: keyof typeof tones;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={`relative py-24 md:py-32 lg:py-40 ${tones[tone]} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
