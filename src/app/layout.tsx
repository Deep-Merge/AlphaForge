import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { RoleProvider } from "@/components/providers/RoleProvider";
import { DemoProvider } from "@/components/providers/DemoProvider";
import "@/styles/globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "AlphaForge AI — Intelligent Algorithmic Trading",
  description:
    "AI-powered trading intelligence platform. AI analyzes, explains, and assists human decision-making.",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/icon.png" }],
  },
  openGraph: {
    title: "AlphaForge AI",
    description:
      "Portfolio demo: FSM trading engine, risk intelligence, and explainable AI decisions.",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaForge AI",
    description:
      "Portfolio demo: FSM trading engine, risk intelligence, and explainable AI decisions.",
    images: ["/og"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body className="font-sans antialiased">
        <RoleProvider>
          <DemoProvider>{children}</DemoProvider>
        </RoleProvider>
      </body>
    </html>
  );
}
