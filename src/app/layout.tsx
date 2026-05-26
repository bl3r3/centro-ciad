import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import { DevConsoleFilter } from "@/components/dev-console-filter";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://centrociad.com"),
  title: {
    default: "CIAD | Aprende creando",
    template: "%s | CIAD",
  },
  description: "Centro educativo con programas de inglés, apoyo escolar, arte y tecnología para niños, adolescentes y adultos.",
  applicationName: "CIAD",
  authors: [{ name: "CIAD" }],
  creator: "CIAD",
  publisher: "CIAD",
  icons: {
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${quicksand.className} h-full antialiased`}>
      <body
        className="min-h-full flex flex-col scroll-smooth"
        suppressHydrationWarning
      >
        <DevConsoleFilter />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
