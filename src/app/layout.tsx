import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const titulo = "CodeStart FIEC";
const descripcion =
  "Plataforma de apoyo al Curso Propedéutico de la FIEC. Fundamentos de programación con práctica guiada y retroalimentación inmediata.";
const sitio = "https://codestart-fiec.vercel.app";
const imagenSocial = {
  url: `${sitio}/social-preview.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "CodeStart FIEC: plataforma de apoyo al curso propedéutico de programación.",
};

export const metadata: Metadata = {
  title: {
    default: titulo,
    template: "%s · CodeStart FIEC",
  },
  description: descripcion,
  openGraph: {
    type: "website",
    url: sitio,
    title: titulo,
    description: descripcion,
    images: [imagenSocial],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descripcion,
    images: [imagenSocial],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800">
        {children}
      </body>
    </html>
  );
}
