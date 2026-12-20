import type { Metadata, Viewport } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mi Grupo · Asociación de Guías y Scouts de Chile",
  description:
    "Puerta de entrada digital para niñas, niños, jóvenes, familias, guiadoras, dirigentes y responsables de la Asociación de Guías y Scouts de Chile (AGSCh).",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon-agsch.svg",
    apple: "/icon-agsch.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#001558",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className={`${nunitoSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F4F6FB] text-[#001558] font-sans selection:bg-[#FEB135]/40 selection:text-[#001558]">
        {children}
      </body>
    </html>
  );
}
