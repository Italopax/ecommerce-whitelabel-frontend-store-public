type DescriptionProps = {
  children: React.ReactNode,
  center?: boolean,
  className?: string,
}

export default function Description({ children, center, className }: DescriptionProps) {
  const descriptionStyle = className || "text-sm text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)]";

  return (
    <p className={`${descriptionStyle} ${center ? "text-center" : ""}`}>
      { children }
    </p>
  );
}
