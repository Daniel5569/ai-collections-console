import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Collections Console Demo",
  description: "Interface demo for overdue B2B accounts. Invented data, no AI model."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
