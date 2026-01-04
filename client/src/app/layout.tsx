import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "S T HVAC Sales And Services",
  description: "Your trusted partner for all HVAC needs.",

  metadataBase: new URL("https://www.sthvacservices.com"),

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        {/* Main content area */}
        <main className="flex-1 w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
