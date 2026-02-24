"use client";

import Link from "next/link";

type LinkProps = {
  children: React.ReactNode,
  href: string,
  className?: string,
}

export default function CustomLink({ children, href, className }: LinkProps) {
  const linkStyle = className || "font-medium transition hover:opacity-90 inline-flex items-center gap-2";

  return (
    <Link href={href} className={linkStyle} style={{ color: "var(--color-primary)" }}>
      { children }
    </Link>
  );
}