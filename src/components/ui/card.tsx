"use client";

type CardProps = {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  const cardClass = className || "mx-auto w-full max-w-md space-y-5 rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] bg-white p-6 shadow-lg sm:p-8";

  return (
    <section
      className={cardClass}
      style={{
        backgroundColor: "color-mix(in oklab, white 98%, var(--color-secondary))",
      }}
    >
      {children}
    </section>
  );
}
