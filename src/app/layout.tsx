import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Julius Trainingsplan 2026",
  description: "HYROX Rimini 28. Mai + MOUNTAINMAN XL 52km 26. September",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
