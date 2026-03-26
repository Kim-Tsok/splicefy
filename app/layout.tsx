import type { Metadata } from "next";
import localFont from "next/font/local"; // Change this
import "./globals.css";

// Configure the local font
const syne = localFont({
  src: "../public/fonts/Syne-VariableFont_wght.ttf", // Point to your file
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Splicify",
  description: "Top Albums and User Connections",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} font-sans antialiased w-screen overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
