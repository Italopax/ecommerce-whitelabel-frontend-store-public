export default function Label({ children, id }: { children: React.ReactNode, id: string }) {
  return (
    <label htmlFor={id} className={"mb-1.5 block text-sm font-medium text-(--foreground)"}>
      { children }
    </label>
  );
}