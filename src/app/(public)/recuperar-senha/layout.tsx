'use client';

export default function RecoverPasswordLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-(--background) font-sans">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:py-16">
        {children}
      </main>
    </div>
  );
}
