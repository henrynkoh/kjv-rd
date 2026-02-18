import type { Metadata } from "next";
import { Libre_Baskerville } from "next/font/google";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  variable: "--font-bible",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rightly Dividing the Word of Truth | KJV & 흠정역",
  description: "Bible verses aligned with 2 Timothy 2:15 — KJV with 흠정역 한글성경전서, by category.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${libreBaskerville.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
