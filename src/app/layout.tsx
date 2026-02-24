import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getStoreConfig } from "@/services";
import { getThemeConfig } from "@/utils/theme";
import { ContextProvider } from "@/store/context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const config = await getStoreConfig();
  return {
    title: config.storeName,
    description: config.description,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const theme = await getThemeConfig();

  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          ["--color-primary" as string]: theme.primaryColor,
          ["--color-secondary" as string]: theme.secondaryColor,
          ["--background" as string]: theme.backgroundColor,
          ["--foreground" as string]: theme.foregroundColor,
        }}
      >
        <ContextProvider>
          {children}
        </ContextProvider>
      </body>
    </html>
  );
}
