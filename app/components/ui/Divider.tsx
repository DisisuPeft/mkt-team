export default function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-px w-full bg-gradient-to-r from-transparent via-zinc-200 to-transparent ${className}`}
      aria-hidden="true"
    />
  );
}
