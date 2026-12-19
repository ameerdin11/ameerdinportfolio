import "./globals.css";
import { Familjen_Grotesk, Instrument_Sans } from "next/font/google";
import { site } from "@/lib/site";

const display = Familjen_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: `${site.name} | ${site.title}`,
  description: site.intro,
  openGraph: { title: `${site.name} | ${site.title}`, description: site.intro, type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
