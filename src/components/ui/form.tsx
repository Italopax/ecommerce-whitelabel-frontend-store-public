type FormProps = {
  children: React.ReactNode,
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  className?: string;
}

export default function Form({ children, onSubmit, className }: FormProps) {
  const formClass = className || "mx-auto w-full max-w-md space-y-5 rounded-2xl border border-[color-mix(in_oklab,var(--color-primary)_20%,transparent_80%)] bg-white p-6 shadow-lg sm:p-8";

  return (
    <form
      className={formClass}
      style={{ 
      backgroundColor: "color-mix(in oklab, white 98%, var(--color-secondary))" }}
      onSubmit={onSubmit}
    >
      { children }
    </form>
  );
}