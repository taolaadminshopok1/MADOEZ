import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const isGhPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isGhPages ? "/MADOEZ" : "";
const siteOrigin = isGhPages
  ? "https://taolaadminshopok1.github.io"
  : "https://bakivfac.info";
const siteUrl = isGhPages
  ? "https://taolaadminshopok1.github.io/MADOEZ/"
  : "https://bakivfac.info";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Lê Khả Định Quốc (Bakicode) — Systems, Anti-Cheat Protocol & Full-Stack",
  description:
    "Portfolio của Lê Khả Định Quốc (Bakicode / MADOEZVN) tại TP. Hồ Chí Minh. Thiết kế hệ thống chống gian lận tầng gói tin (Java 21 + #![no_std] Rust JNI), tối ưu mạng Windows tầng WinDivert, BakiFs Client 3D và hạ tầng cộng đồng.",
  keywords: [
    "Lê Khả Định Quốc",
    "Bakicode",
    "MADOEZVN",
    "VNIAC",
    "Anti-Cheat Developer",
    "Rust JNI",
    "Java 21",
    "PacketEvents",
    "WinDivert",
    "HyperXDLD",
    "BakiFs Client",
    "Full-Stack Developer Vietnam",
  ],
  authors: [{ name: "Lê Khả Định Quốc (Bakicode)", url: "https://github.com/taolaadminshopok1" }],
  creator: "Lê Khả Định Quốc",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "BAKICODE // MADOEZVN LAB",
    title: "Lê Khả Định Quốc (Bakicode) — Systems, Protocol & Full-Stack",
    description:
      "Hệ thống chống gian lận tầng gói tin (Java 21 + #![no_std] Rust JNI), HyperXDLD v7.0 Pro (WinDivert / Tauri v2), BakiFs 3D Client & plugin bảo mật mã nguồn mở.",
    images: [
      {
        url: `${basePath}/og-image.svg`,
        width: 1200,
        height: 630,
        alt: "BAKICODE // MADOEZVN LAB — Lê Khả Định Quốc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lê Khả Định Quốc (Bakicode) — Systems & Anti-Cheat Engineer",
    description:
      "Java 21 + #![no_std] Rust JNI Anti-Cheat, WinDivert network optimization & full-stack tooling from Ho Chi Minh City, Vietnam.",
    images: [`${basePath}/og-image.svg`],
  },
  icons: {
    icon: [{ url: `${basePath}/icon.svg`, type: "image/svg+xml" }],
    shortcut: [{ url: `${basePath}/icon.svg`, type: "image/svg+xml" }],
    apple: [{ url: `${basePath}/icon.svg`, type: "image/svg+xml" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#050505] font-sans text-[#f5f5f7] antialiased">
        {children}
      </body>
    </html>
  );
}
