type InputProps = {
  type: "text" | "email" | "password" | "tel" | "url" | "none" | "numeric" | "decimal";
  id: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  disabled?: boolean;
};

export default function Input({
  id,
  type,
  value,
  onChange,
  placeholder,
  disabled = false,
}: InputProps) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={"w-full rounded-xl border border-[color-mix(in_oklab,var(--foreground)_12%,transparent_88%)] bg-white px-4 py-3 text-(--foreground) placeholder-[color-mix(in_oklab,var(--foreground)_45%,transparent_55%)] outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_25%,transparent_75%)]"}
      disabled={disabled}
    />
  );
}
