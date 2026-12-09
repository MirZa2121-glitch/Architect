import type { Metadata } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "./modules/language/language";
import "./globals.css";

const jura = localFont({
  src: "../public/fonts/Jura/Jura-VariableFont_wght.ttf",
  variable: "--font-jura",
  weight: "300 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Architect",
  description: "Architecture, design, and creative ideas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jura.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
