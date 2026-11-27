import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter_Tight } from "next/font/google";
import "./globals.css";

// next/font laddar ner typsnitten vid bygget och serverar dem från vår egen domän,
// så ingen förfrågan går till Google när en besökare öppnar sidan.
// latin-ext laddas bara om tecknen faktiskt förekommer (unicode-range).
const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"], // optisk storlek: formen anpassas efter textstorleken
  variable: "--font-bricolage",
});

const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: "Arkivet",
  description: "Katalogisera dina skivor genom att fota dem.",
};

// Webbläsarens verktygsfält i mobilen får samma färg som sidan.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ec" },
    { media: "(prefers-color-scheme: dark)", color: "#161616" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sv"
      className={`${bricolage.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-page font-sans text-15 text-ink">
        {children}
      </body>
    </html>
  );
}
