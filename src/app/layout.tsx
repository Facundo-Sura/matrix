import type { Metadata } from "next";
import { Fira_Code, VT323 } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Facundo Sura | Full Stack Developer",
  description: "Portfolio personal de Facundo Sura - Desarrollador Full Stack. Construyendo soluciones digitales desde el kernel hasta la UI.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "Portfolio", "Web Development"],
  authors: [{ name: "Facundo Sura" }],
  openGraph: {
    title: "Facundo Sura | Full Stack Developer",
    description: "Desarrollador Full Stack - Construyendo soluciones digitales desde el kernel hasta la UI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link 
          rel="icon" 
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💻</text></svg>" 
        />
      </head>
      <body className={`${firaCode.variable} ${vt323.variable}`}>
        {children}
      </body>
    </html>
  );
}
