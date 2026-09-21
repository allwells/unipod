import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unipod — Startup Incubator",
  description:
    "Unipod is a startup incubator that helps early-stage founders go from idea to first customers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const companyId = process.env.NEXT_PUBLIC_SWIFT_AGENTS_COMPANY_ID;
  const apiKey = process.env.NEXT_PUBLIC_SWIFT_AGENTS_API_KEY;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        {companyId && apiKey && (
          <Script
            src="https://widget.swiftagents.org/dist/widget-ui.js"
            data-company-id={companyId}
            data-api-key={apiKey}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
