import type { ReactNode } from "react";
import { Footer } from "../components/footer/footer";
import "./globals.scss";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
