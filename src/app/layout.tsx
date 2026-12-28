import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Disha Dhingra | Data Analyst Portfolio",
    template: "%s | Disha Dhingra",
  },
  description:
    "Disha Dhingra’s data analytics portfolio: MIS reporting, Power BI dashboards, SQL analysis, and business operations insights.",
  applicationName: "Disha Dhingra Portfolio",
  openGraph: {
    title: "Disha Dhingra | Data Analyst Portfolio",
    description:
      "Turning business data into clear, practical stories through reporting, dashboards, and analysis.",
    type: "website",
    images: [{ url: "/og-card.svg", width: 1200, height: 630, alt: "Disha Dhingra data analyst portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Disha Dhingra | Data Analyst Portfolio",
    description: "MIS reporting, business intelligence, and data visualization.",
    images: ["/og-card.svg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eee4d1",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
