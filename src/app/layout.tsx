import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpendWise — Salary-to-Salary Financial Coach",
  description:
    "Don't just track where your salary went. Know what you can safely spend next.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FFF5F5] text-slate-900 font-sans antialiased selection:bg-[#B91C1C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
