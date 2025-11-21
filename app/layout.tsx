import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nizar Hoss | Operations Management & Technology Enthusiast",
  description: "Professional portfolio of Nizar Hoss, Operations Management student at WWU (Class of 2025). Experience in operations, project management, and smart home technology solutions.",
  keywords: ["Nizar Hoss", "Operations Management", "WWU", "Project Manager", "Smart Home", "Technology", "Portfolio"],
  authors: [{ name: "Nizar Hoss" }],
  creator: "Nizar Hoss",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nizarhoss.com",
    title: "Nizar Hoss | Operations Management & Technology Enthusiast",
    description: "Professional portfolio showcasing experience in operations management, project management, and technology solutions.",
    siteName: "Nizar Hoss Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nizar Hoss | Operations Management & Technology Enthusiast",
    description: "Professional portfolio showcasing experience in operations management, project management, and technology solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/batman.svg" sizes="any" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
