import type { Metadata } from "next";
import { Inter, Roboto, Raleway, Merriweather, Playfair_Display, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto", weight: ["300", "400", "500", "700"] });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });
const merriweather = Merriweather({ subsets: ["latin"], variable: "--font-merriweather", weight: ["300", "400", "700"] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });

export const metadata: Metadata = {
  title: "Resumaker - Crea CVs profesionales",
  description: "Crea CVs bonitos y profesionales en minutos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${roboto.variable} ${raleway.variable} ${merriweather.variable} ${playfair.variable} ${lora.variable} ${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
