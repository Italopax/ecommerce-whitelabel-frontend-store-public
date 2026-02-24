export default function Error({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg bg-[color-mix(in_oklab,#ef4444_12%,transparent_88%)] px-4 py-2.5 text-sm text-[#b91c1c]">
      { children }
    </p>
  );
}