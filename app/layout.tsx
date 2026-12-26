import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "../components/footer/footer";
import { siteLocale, siteUrl } from "../constants/site";
import "./globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteLocale.replace("_", "-")}>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
