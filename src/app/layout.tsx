import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

export const metadata: Metadata = {
  title: {
    default: "OBN Creative — Beyond Digital",
    template: "%s | OBN Creative",
  },
  description:
    "OBN Creative builds connected digital experiences through website development, SEO, digital marketing, app development and strategy.",
  applicationName: "OBN Creative",
  metadataBase: new URL("https://www.obn.org.in"),
  openGraph: {
    title: "OBN Creative — Beyond Digital",
    description:
      "Digital experiences designed to move ambitious businesses forward.",
    siteName: "OBN Creative",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#070b13",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
