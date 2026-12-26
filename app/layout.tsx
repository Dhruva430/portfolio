import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Header from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/toaster";
import { MouseTrail } from "@/components/mouseTrail";
import { ThemeProvider } from "@/components/theme-provider";
import { BASE_URL } from "@/lib/constants";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Dhruva Kushwaha — Backend Engineer",
    template: "%s · Dhruva Kushwaha",
  },
  description:
    "Backend engineer building correct, scalable systems in Go, PostgreSQL and TypeScript. Co-founder & engineer at Finalist (1,300+ teams, 135 scrims, 40 tournaments).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} md:cursor-none`}
    >
      <body className="bg-background text-foreground font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MouseTrail />
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
