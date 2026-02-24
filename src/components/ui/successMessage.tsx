export default function SuccessMessage({ children }: { children: React.ReactNode }) {
  return (
    <p className="bg-[color-mix(in_oklab,var(--color-primary)_15%,transparent_85%)] py-2.5 px-4 text-[#065f46]">
      { children }
    </p>
  );
}