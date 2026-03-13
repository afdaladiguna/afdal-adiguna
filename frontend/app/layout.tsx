import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Afdal Adiguna | Full Stack Developer",
  description: "Full Stack Developer specializing in backend development and data-driven systems. Building robust, scalable applications with Go, Next.js, and modern technologies.",
  keywords: ["Full Stack Developer", "Backend Developer", "Go", "Next.js", "TypeScript", "Data Engineering"],
  authors: [{ name: "Afdal Adiguna" }],
  openGraph: {
    title: "Afdal Adiguna | Full Stack Developer",
    description: "Full Stack Developer specializing in backend development and data-driven systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
