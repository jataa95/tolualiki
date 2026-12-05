import { Bricolage_Grotesque, Instrument_Serif, Inter_Tight } from "next/font/google";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

/** Bare document shell. The website's chrome and styles live in (site)/layout.tsx so the /studio dashboard stays unstyled by them. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
