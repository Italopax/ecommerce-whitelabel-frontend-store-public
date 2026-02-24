import Loading from "./loading";

type ButtonProps = {
  onClick?: () => void;
  children: React.ReactNode;
  type: "button" | "submit" | "reset";
  loading?: boolean;
  className?: string;
  disableStyle?: boolean;
};

export default function Button({
  onClick,
  type,
  children,
  loading = false,
  className,
  disableStyle = false,
}: ButtonProps) {
  const buttonClass = className || "inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-3.5 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2";
  
  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonClass}
      style={disableStyle ? {} : { backgroundColor: "var(--color-primary)" }}
    >
      { loading ? <Loading /> : children }
    </button>
  );
}
