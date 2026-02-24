type TitleProps = {
  children: React.ReactNode,
  className?: string,
  complementClassName?: string,
}

export default function Title({ children, className, complementClassName }: TitleProps) {
  const titleStyle = className || "text-xl font-semibold text-(--foreground) sm:text-2xl";

  return (
    <h1 className={`${titleStyle} ${complementClassName}`}>
      { children }
    </h1>
  );
}